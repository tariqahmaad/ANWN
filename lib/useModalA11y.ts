'use client';

import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Body scroll locks are ref-counted: the donation receipt can open on top of
   the pledge view, and the first modal to close must not unlock the page
   underneath a modal that is still open. */
let lockCount = 0;
let savedOverflow = '';
let savedPaddingRight = '';

/* Open dialogs, bottom-first. Only the last entry (the dialog the reader sees
   on top) may answer Escape or trap Tab — otherwise a Search palette opened
   above another dialog would close both at once. */
interface DialogEntry {
  id: number;
  /** Resolves the panel at event time; the element may mount after the entry. */
  panel: () => HTMLElement | null;
}

const dialogStack: DialogEntry[] = [];
let nextDialogId = 0;

function lockBodyScroll() {
  if (lockCount === 0) {
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    savedOverflow = document.body.style.overflow;
    savedPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
  }
  lockCount += 1;
}

function unlockBodyScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow;
    document.body.style.paddingRight = savedPaddingRight;
  }
}

interface ModalA11yOptions {
  /** Whether the dialog is currently rendered. */
  open: boolean;
  /** Closes the dialog. Read through a ref, so an inline arrow is safe. */
  onClose: () => void;
  /** Optional element to focus first (e.g. a search input). */
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * One accessible dialog contract for every modal (NFR-2, AGENTS §6.5):
 * Esc closes, Tab is trapped inside the panel, background scroll is locked,
 * focus moves in on open and returns to the trigger on close.
 *
 * Dialogs stack: when one opens above another, only the top-most dialog
 * handles Escape and Tab, and closing it returns focus to whatever was
 * focused inside the dialog underneath.
 *
 * Returns the ref to attach to the dialog panel (`role="dialog"` element).
 */
export function useModalA11y<T extends HTMLElement = HTMLDivElement>({
  open,
  onClose,
  initialFocusRef,
}: ModalA11yOptions) {
  const panelRef = useRef<T | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const initialFocusRefRef = useRef(initialFocusRef);

  useEffect(() => {
    onCloseRef.current = onClose;
    initialFocusRefRef.current = initialFocusRef;
  });

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockBodyScroll();

    const entry: DialogEntry = {
      id: nextDialogId++,
      panel: () => panelRef.current,
    };
    dialogStack.push(entry);

    const isTopMost = () => dialogStack[dialogStack.length - 1]?.id === entry.id;

    const focusTimer = window.setTimeout(() => {
      if (!isTopMost()) return;
      const preferred = initialFocusRefRef.current?.current;
      const fallback = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE) ?? null;
      (preferred ?? fallback ?? panelRef.current)?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTopMost()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0
      );
      if (focusable.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      unlockBodyScroll();

      const index = dialogStack.findIndex((dialog) => dialog.id === entry.id);
      if (index !== -1) dialogStack.splice(index, 1);

      const previous = previouslyFocused.current;
      if (!previous || !document.contains(previous)) return;

      const top = dialogStack[dialogStack.length - 1];
      // No dialog left: focus returns to the page trigger. A dialog is still
      // open: focus may only return into it — a lower dialog closing must not
      // pull focus out of the one the reader is still using.
      const returnFocus = !top || Boolean(top.panel()?.contains(previous));
      if (returnFocus) previous.focus();
    };
  }, [open]);

  return panelRef;
}
