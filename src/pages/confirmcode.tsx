import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "../css/confirmcode.css";

export default function ConfirmCode() {
    const [digits, setDigits] = useState<string[]>(Array.from({ length: 6 }, () => ""));
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const codeInputs = useRef<Array<HTMLInputElement | null>>([]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (digits.some(digit => !/^\d$/.test(digit))) {
            setError("Vui lòng nhập mã gồm 6 chữ số");
            return;
        }
        navigate("/change-password");
    };

    const updateDigits = (startIndex: number, input: string) => {
        const enteredDigits = input.replace(/\D/g, "").slice(0, 6 - startIndex);
        if (!enteredDigits) return;

        const nextDigits = [...digits];
        for (let offset = 0; offset < enteredDigits.length; offset++) {
            nextDigits[startIndex + offset] = enteredDigits[offset];
        }
        setDigits(nextDigits);
        setError("");
        codeInputs.current[Math.min(startIndex + enteredDigits.length, 5)]?.focus();
    };

    return (
        <div className="confirm-code-page">
            <form className="confirm-code-card" onSubmit={handleSubmit}>
                <h1>Xác nhận mã</h1>
                <p className="confirm-code-intro">Nhập mã xác nhận gồm 6 chữ số để tiếp tục.</p>

                <p className="confirm-code-label" id="confirmation-code-label">Mã xác nhận</p>
                <div className="confirm-code-inputs" role="group" aria-labelledby="confirmation-code-label">
                    {digits.map((digit, index) => (
                        <input
                            key={index}
                            ref={element => {
                                codeInputs.current[index] = element;
                            }}
                            className="confirm-code-digit"
                            type="text"
                            inputMode="numeric"
                            autoComplete={index === 0 ? "one-time-code" : "off"}
                            pattern="[0-9]"
                            maxLength={1}
                            aria-label={`Chữ số ${index + 1} trên 6`}
                            value={digit}
                            onFocus={event => event.currentTarget.select()}
                            onChange={event => {
                                const inputValue = event.target.value.replace(/\D/g, "");
                                if (!inputValue) {
                                    const nextDigits = [...digits];
                                    nextDigits[index] = "";
                                    setDigits(nextDigits);
                                    setError("");
                                    return;
                                }
                                updateDigits(index, event.target.value);
                            }}
                            onKeyDown={event => {
                                if (event.key === "Backspace" && !digit && index > 0) {
                                    event.preventDefault();
                                    const nextDigits = [...digits];
                                    nextDigits[index - 1] = "";
                                    setDigits(nextDigits);
                                    codeInputs.current[index - 1]?.focus();
                                } else if (event.key === "ArrowLeft" && index > 0) {
                                    codeInputs.current[index - 1]?.focus();
                                } else if (event.key === "ArrowRight" && index < 5) {
                                    codeInputs.current[index + 1]?.focus();
                                }
                            }}
                            onPaste={event => {
                                const pastedCode = event.clipboardData.getData("text");
                                if (!/\d/.test(pastedCode)) return;
                                event.preventDefault();
                                updateDigits(index, pastedCode);
                            }}
                            required
                        />
                    ))}
                </div>
                {error && <p className="confirm-code-error" role="alert">{error}</p>}

                <button type="submit">Tiếp tục</button>
            </form>
        </div>
    );
}
