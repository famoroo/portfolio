"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * デモ用：この端末のブラウザ（localStorage）に保存される state。
 * サーバーでは保存内容を読めないので、表示後に一度だけ読み込み、ready を true にする。
 */
export function usePersisted<T>(key: string, init: () => T) {
    const [state, setState] = useState<T>(init);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(key);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            if (saved) setState(JSON.parse(saved) as T);
        } catch {
            // 壊れていたら初期データのまま
        }
        setReady(true);
    }, [key]);

    useEffect(() => {
        if (ready) localStorage.setItem(key, JSON.stringify(state));
    }, [key, state, ready]);

    const reset = useCallback(() => setState(init()), [init]);

    return { state, setState, ready, reset };
}
