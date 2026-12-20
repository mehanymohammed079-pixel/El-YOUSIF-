import {
  Bot,
  Loader2,
  MessageCircle,
  Send,
  ShoppingBag,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, buildWhatsAppUrl } from '../data/elYousifData';
import type { PageId } from './Navbar';

export interface CartAddItem {
  id: string;
  quantity: number;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isStreaming?: boolean;
  addedProducts?: string[];
  removedProducts?: string[];
  clearedCart?: boolean;
}

interface AssistantWidgetProps {
  cartQuantities: Record<string, number>;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClose: () => void;
  onAddCartItems: (items: CartAddItem[]) => void;
  onRemoveProducts: (ids: string[]) => void;
  onClearCart: () => void;
  onNavigate: (page: PageId) => void;
}

export function AssistantWidget({
  cartQuantities,
  isOpen,
  onToggleOpen,
  onClose,
  onAddCartItems,
  onRemoveProducts,
  onClearCart,
  onNavigate,
}: AssistantWidgetProps) {
  const { strings, languageLabel } = useLanguage();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: strings.assistant.welcome,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const chatAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: strings.assistant.welcome } : m))
    );
  }, [strings.assistant.welcome]);

  const suggestedPrompts = useMemo(
    () => [strings.assistant.prompt1, strings.assistant.prompt2, strings.assistant.prompt3],
    [strings.assistant.prompt1, strings.assistant.prompt2, strings.assistant.prompt3]
  );

  const cartEntries = useMemo(
    () =>
      PRODUCTS.filter((p) => (cartQuantities[p.id] ?? 0) > 0).map((product) => ({
        product,
        qty: cartQuantities[product.id],
      })),
    [cartQuantities]
  );

  const cartWhatsAppUrl = useMemo(() => {
    if (cartEntries.length === 0) return '';
    const list = cartEntries
      .map(
        ({ product, qty }, idx) =>
          `${idx + 1}. ${product.name} (${product.capacityRange}) × ${qty.toLocaleString()}`
      )
      .join('\n');
    return buildWhatsAppUrl(
      `Hello El Yousif, please share technical details and quotation for the following products:\n${list}`
    );
  }, [cartEntries]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (chatAbortRef.current) {
        chatAbortRef.current.abort();
        chatAbortRef.current = null;
      }
    };
  }, []);

  function cancelActiveRequest() {
    if (chatAbortRef.current) {
      chatAbortRef.current.abort();
      chatAbortRef.current = null;
    }
    setIsLoading(false);
    setMessages((prev) => prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m)));
  }

  function applyAssistantActions(data: {
    addItems?: CartAddItem[];
    addToCartIds?: string[];
    removeFromCartIds?: string[];
    clearCart?: boolean;
    navigateToPage?: string;
  }) {
    let addedItems: CartAddItem[] = [];
    if (Array.isArray(data.addItems) && data.addItems.length > 0) {
      addedItems = data.addItems.filter(
        (item) =>
          typeof item?.id === 'string' &&
          PRODUCTS.some((p) => p.id === item.id) &&
          typeof item.quantity === 'number' &&
          item.quantity >= 1
      );
    } else if (Array.isArray(data.addToCartIds) && data.addToCartIds.length > 0) {
      addedItems = data.addToCartIds
        .filter((id) => PRODUCTS.some((p) => p.id === id))
        .map((id) => ({ id, quantity: 1 }));
    }

    const removedIds = Array.isArray(data.removeFromCartIds) ? data.removeFromCartIds : [];
    const shouldClear = data.clearCart === true;

    if (shouldClear) {
      onClearCart();
    } else {
      if (addedItems.length > 0) {
        onAddCartItems(addedItems);
      }
      if (removedIds.length > 0) {
        onRemoveProducts(removedIds);
      }
    }

    if (
      data.navigateToPage &&
      ['home', 'about', 'products', 'offers', 'maintenance', 'clients', 'contacts', 'downloads'].includes(
        data.navigateToPage
      )
    ) {
      onNavigate(data.navigateToPage as PageId);
    }

    const addedNames = addedItems
      .map((item) => {
        const productName = PRODUCTS.find((p) => p.id === item.id)?.name;
        return productName ? `${productName} × ${item.quantity.toLocaleString()}` : null;
      })
      .filter((label): label is string => Boolean(label));

    const removedNames = removedIds
      .map((id) => PRODUCTS.find((p) => p.id === id)?.name)
      .filter((name): name is string => Boolean(name));

    return { addedNames, removedNames, shouldClear };
  }

  const sendTextMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    if (isLoading) {
      cancelActiveRequest();
    }

    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `user-${now}`,
      role: 'user',
      text: trimmed,
    };
    const assistantId = `assistant-${now + 1}`;

    const priorHistory = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setErrorText('');
    setIsLoading(true);

    const abortController = new AbortController();
    chatAbortRef.current = abortController;
    let timedOut = false;
    let watchdogId = window.setTimeout(() => {
      timedOut = true;
      abortController.abort();
    }, 18000);

    const resetWatchdog = () => {
      window.clearTimeout(watchdogId);
      watchdogId = window.setTimeout(() => {
        timedOut = true;
        abortController.abort();
      }, 15000);
    };

    try {
      const response = await fetch('/api/assistant/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortController.signal,
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory,
          cartQuantities,
          uiLanguage: languageLabel,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'Unable to reach the assistant right now.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      interface StreamDonePayload {
        reply?: string;
        addItems?: CartAddItem[];
        addToCartIds?: string[];
        removeFromCartIds?: string[];
        clearCart?: boolean;
        navigateToPage?: string;
      }

      let sseBuffer = '';
      let streamedText = '';
      let bubbleCreated = false;
      let finalPayload: StreamDonePayload | null = null;

      const ensureAssistantBubble = (text: string, streaming: boolean) => {
        if (!bubbleCreated) {
          bubbleCreated = true;
          setIsLoading(false);
          setMessages((prev) => [
            ...prev,
            {
              id: assistantId,
              role: 'assistant',
              text,
              isStreaming: streaming,
            },
          ]);
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, text, isStreaming: streaming } : m
            )
          );
        }
      };

      const processEventBlock = (rawBlock: string) => {
        const lines = rawBlock.split('\n');
        let eventName = 'message';
        const dataLines: string[] = [];

        for (const line of lines) {
          if (line.startsWith('event:')) {
            eventName = line.slice(6).trim();
          } else if (line.startsWith('data:')) {
            dataLines.push(line.slice(5).trimStart());
          }
        }

        if (dataLines.length === 0) return;
        let parsed: Record<string, unknown>;
        try {
          parsed = JSON.parse(dataLines.join('\n')) as Record<string, unknown>;
        } catch {
          return;
        }

        if (eventName === 'delta' && typeof parsed.text === 'string') {
          streamedText += parsed.text;
          ensureAssistantBubble(streamedText, true);
        } else if (eventName === 'done') {
          finalPayload = parsed as StreamDonePayload;
        } else if (eventName === 'error') {
          throw new Error(
            typeof parsed.error === 'string'
              ? parsed.error
              : 'Unable to reach the assistant right now.'
          );
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        resetWatchdog();
        sseBuffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

        let sepIndex = sseBuffer.indexOf('\n\n');
        while (sepIndex !== -1) {
          const rawBlock = sseBuffer.slice(0, sepIndex).trim();
          sseBuffer = sseBuffer.slice(sepIndex + 2);
          if (rawBlock) {
            processEventBlock(rawBlock);
          }
          sepIndex = sseBuffer.indexOf('\n\n');
        }
      }

      if (sseBuffer.trim()) {
        processEventBlock(sseBuffer.trim());
      }

      const payload: StreamDonePayload = finalPayload || { reply: streamedText };
      const { addedNames, removedNames, shouldClear } = applyAssistantActions(payload);
      const replyText =
        (typeof payload.reply === 'string' && payload.reply.trim()) ||
        streamedText.trim() ||
        strings.assistant.welcome;

      if (!bubbleCreated) {
        setIsLoading(false);
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: 'assistant',
            text: replyText,
            isStreaming: false,
            addedProducts: addedNames.length > 0 ? addedNames : undefined,
            removedProducts: removedNames.length > 0 ? removedNames : undefined,
            clearedCart: shouldClear || undefined,
          },
        ]);
      } else {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: replyText,
                  isStreaming: false,
                  addedProducts: addedNames.length > 0 ? addedNames : undefined,
                  removedProducts: removedNames.length > 0 ? removedNames : undefined,
                  clearedCart: shouldClear || undefined,
                }
              : m
          )
        );
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, isStreaming: false } : m))
      );
      if (timedOut) {
        setErrorText('Response timed out. Please try again.');
      } else if ((err as { name?: string })?.name !== 'AbortError') {
        setErrorText(err instanceof Error ? err.message : 'Something went wrong.');
      }
      setIsLoading(false);
    } finally {
      window.clearTimeout(watchdogId);
      if (chatAbortRef.current === abortController) {
        chatAbortRef.current = null;
      }
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendTextMessage(inputValue);
  };

  const handleToggleOpen = () => {
    if (isOpen) {
      cancelActiveRequest();
    }
    onToggleOpen();
  };

  return (
    <>
      {isOpen ? (
        <section
          data-no-swipe="true"
          aria-label="El Yousif AI Assistant"
          className={`fixed right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl flex flex-col overflow-hidden ${
            cartEntries.length > 0 ? 'bottom-44 max-h-[60vh]' : 'bottom-24 max-h-[70vh]'
          }`}
        >
          <div className="bg-slate-900 dark:bg-slate-950 text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0 border-b border-slate-800">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#2F8512] flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-white truncate">{strings.assistant.title}</h2>
                <p className="text-[11px] text-slate-300 truncate">{strings.assistant.subtitle}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                cancelActiveRequest();
                onClose();
              }}
              aria-label="Close assistant"
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {cartEntries.length > 0 ? (
            <div className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3396] dark:text-blue-400 hover:underline cursor-pointer truncate"
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {strings.assistant.cartLabel} ({cartEntries.length}):{' '}
                  {cartEntries
                    .map(({ product, qty }) => `${product.name} × ${qty.toLocaleString()}`)
                    .join(', ')}
                </span>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={cartWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#2F8512] hover:bg-[#23680C] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{strings.nav.whatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={onClearCart}
                  aria-label="Clear inquiry cart"
                  className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/60 dark:bg-slate-950/60"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  dir="auto"
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#1D3396] text-white'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <div>{msg.text}</div>

                  {msg.addedProducts && msg.addedProducts.length > 0 ? (
                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs font-medium text-[#2F8512] dark:text-[#6ee755]">
                      {strings.assistant.addedToCart}: {msg.addedProducts.join(' · ')}
                    </div>
                  ) : null}

                  {msg.removedProducts && msg.removedProducts.length > 0 ? (
                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {strings.assistant.removedFromCart}: {msg.removedProducts.join(' · ')}
                    </div>
                  ) : null}

                  {msg.clearedCart ? (
                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {strings.assistant.cartCleared}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}

            {isLoading ? (
              <div className="flex items-start">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-300 inline-flex items-center gap-2.5">
                  <Loader2
                    className="w-3.5 h-3.5 animate-spin text-[#1D3396] dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{strings.assistant.thinking}</span>
                  <button
                    type="button"
                    onClick={cancelActiveRequest}
                    aria-label={strings.assistant.stop}
                    className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : null}

            {errorText ? (
              <p
                role="alert"
                className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2"
              >
                {errorText}
              </p>
            ) : null}
          </div>

          {messages.length <= 2 ? (
            <div className="px-3 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-1.5 shrink-0">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  dir="auto"
                  onClick={() => void sendTextMessage(prompt)}
                  className="text-xs px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              dir="auto"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={strings.assistant.placeholder}
              aria-label="Message El Yousif Assistant"
              className="flex-1 min-w-0 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-[#1D3396] dark:focus:border-blue-400 focus:ring-2 focus:ring-[#1D3396]/15"
            />

            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="Send message"
              className="p-2.5 bg-[#1D3396] hover:bg-[#14236B] disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        data-no-swipe="true"
        onClick={handleToggleOpen}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close El Yousif Assistant' : 'Open El Yousif AI Assistant'}
        className={`fixed right-4 sm:right-6 z-50 w-[60px] h-[60px] sm:w-16 sm:h-16 rounded-full bg-[#1D3396] hover:bg-[#14236B] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D3396] ${
          cartEntries.length > 0 ? 'bottom-22' : 'bottom-5'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
        ) : (
          <Bot className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
        )}

        {!isOpen && cartEntries.length > 0 ? (
          <span className="absolute -top-1 -left-1 min-w-[24px] h-6 px-1.5 rounded-full bg-[#2F8512] text-white font-mono text-xs font-bold flex items-center justify-center tabular-nums border-2 border-white dark:border-slate-900">
            {cartEntries.length}
          </span>
        ) : null}
      </button>
    </>
  );
}
