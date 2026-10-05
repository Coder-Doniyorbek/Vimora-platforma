"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface ManualPaymentFormProps {
  orderId: string;
  orderNumber: string;
  amount: number;
}

export function ManualPaymentForm({ orderId, orderNumber, amount }: ManualPaymentFormProps) {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const CARD_NUMBER = "8600 1234 5678 9012";
  const CARD_HOLDER = "VIMORA PLATFORM";

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Faqat JPG, PNG yoki WEBP fayl yuklang");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Fayl hajmi 5MB dan oshmasligi kerak");
      return;
    }

    setReceiptFile(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!receiptFile) {
      toast.error("Iltimos, to'lov chekini yuklang");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("receipt", receiptFile);

      const uploadResponse = await fetch("/api/payments/upload-receipt", {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || "Receipt upload failed");
      }

      const uploadData = await uploadResponse.json();

      const submitResponse = await fetch("/api/payments/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          receiptUrl: uploadData.url,
          receiptOriginalName: uploadData.originalName,
          receiptMimeType: uploadData.mimeType,
          receiptSize: uploadData.size,
        }),
      });

      if (!submitResponse.ok) {
        const errorData = await submitResponse.json();
        throw new Error(errorData.error || "Payment submission failed");
      }

      toast.success("To'lov cheki muvaffaqiyatli yuborildi!");
      setTimeout(() => {
        router.refresh();
      }, 1000);

    } catch (error) {
      console.error("Payment submission error:", error);
      toast.error(error instanceof Error ? error.message : "Xatolik yuz berdi. Qayta urinib ko'ring.");
    } finally {
      setIsUploading(false);
    }
  }

  function copyCardNumber() {
    navigator.clipboard.writeText(CARD_NUMBER.replace(/\s/g, ""));
    toast.success("Karta raqami nusxalandi");
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      {/* Payment Card Section */}
      <div className="card" style={{ marginBottom: "40px" }}>
        <div style={{ padding: "45px 40px" }}>
          <h2 className="serif" style={{ 
            fontSize: "1.8rem", 
            textAlign: "center", 
            margin: "0 0 40px",
            color: "var(--gold-dark)"
          }}>
            Pul o'tkazish
          </h2>

          {/* Credit Card Display */}
          <div style={{
            background: "linear-gradient(135deg, #18201d 0%, #2d3a35 100%)",
            borderRadius: "20px",
            padding: "45px 35px",
            color: "var(--cream)",
            boxShadow: "0 15px 35px rgba(0,0,0,0.2), 0 0 1px rgba(166,124,69,0.3)",
            position: "relative",
            overflow: "hidden",
            marginBottom: "35px"
          }}>
            {/* Decorative gradient circle */}
            <div style={{
              position: "absolute",
              top: "-50px",
              right: "-50px",
              width: "200px",
              height: "200px",
              background: "radial-gradient(circle, rgba(166,124,69,0.15) 0%, transparent 70%)",
              borderRadius: "50%"
            }}></div>
            
            <div style={{ position: "relative", zIndex: 1 }}>
              {/* Card label */}
              <div style={{ 
                fontSize: "0.7rem", 
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                opacity: 0.6,
                marginBottom: "20px",
                fontWeight: "500"
              }}>
                KARTA RAQAMI
              </div>

              {/* Card number */}
              <div style={{ 
                fontSize: "2rem", 
                letterSpacing: "0.1em",
                fontFamily: "Monaco, monospace",
                marginBottom: "45px",
                fontWeight: "600",
                textAlign: "center",
                wordSpacing: "0.5em"
              }}>
                {CARD_NUMBER}
              </div>
              
              {/* Card holder info and copy button */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ 
                    fontSize: "0.65rem", 
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    opacity: 0.6,
                    marginBottom: "12px",
                    fontWeight: "500"
                  }}>
                    Karta egasi
                  </div>
                  <div style={{ 
                    fontSize: "1.15rem",
                    fontFamily: "Georgia, serif",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase"
                  }}>
                    {CARD_HOLDER}
                  </div>
                </div>
                
                <button
                  onClick={copyCardNumber}
                  type="button"
                  style={{
                    background: "var(--gold)",
                    color: "var(--ink)",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 5px 15px rgba(166,124,69,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Copy size={16} />
                  Nusxalash
                </button>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div style={{
            padding: "25px 30px",
            background: "rgba(166, 124, 69, 0.05)",
            borderLeft: "4px solid var(--gold)",
            borderRadius: "8px",
            marginBottom: "35px"
          }}>
            <h3 className="serif" style={{ 
              fontSize: "1.1rem", 
              marginBottom: "18px",
              color: "var(--gold-dark)",
              margin: 0
            }}>
              📝 O'tkazish bosqichlari
            </h3>
            <ol style={{ 
              paddingLeft: "24px", 
              margin: "15px 0 0",
              color: "var(--ink)",
              lineHeight: "1.8",
              fontSize: "0.95rem"
            }}>
              <li style={{ marginBottom: "12px" }}>
                Yuqoridagi karta raqamiga <strong style={{ color: "var(--gold-dark)" }}>
                  {new Intl.NumberFormat("uz-UZ").format(amount)} so'm
                </strong> pul o'tkazing
              </li>
              <li style={{ marginBottom: "12px" }}>
                Bank ilovasidan to'lov chekini (screenshot) saqlang
              </li>
              <li style={{ marginBottom: "12px" }}>
                Quyida chekni JPG, PNG yoki WEBP formatida yuklang (max 5MB)
              </li>
              <li style={{ marginBottom: "12px" }}>
                Administrator 1-2 soat ichida tekshiradi
              </li>
              <li>
                Tasdiqlangandan so'ng buyurtmangiz faollashadi
              </li>
            </ol>
          </div>

          {/* Alert */}
          <div style={{
            padding: "18px 22px",
            background: "rgba(59, 130, 246, 0.08)",
            border: "1px solid rgba(59, 130, 246, 0.2)",
            borderRadius: "8px",
            display: "flex",
            gap: "15px",
            alignItems: "flex-start"
          }}>
            <AlertCircle size={20} style={{ color: "#3b82f6", flexShrink: 0, marginTop: "2px" }} />
            <div style={{ fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.5" }}>
              <strong>Muhim:</strong> Chekda to'lov summasi, tarix va vaqtni aniq ko'rinishini tekshiring. Noto'g'ri cheklar rad qilinadi.
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Upload Section */}
      <form onSubmit={handleSubmit} className="card">
        <div style={{ padding: "45px 40px" }}>
          <h2 className="serif" style={{ 
            fontSize: "1.8rem", 
            textAlign: "center", 
            margin: "0 0 35px",
            color: "var(--gold-dark)"
          }}>
            To'lov chekini yuklash
          </h2>

          {/* File Input */}
          <div style={{ marginBottom: "30px" }}>
            <input
              type="file"
              id="receipt"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleFileChange}
              disabled={isUploading}
              style={{ display: "none" }}
            />
            <label
              htmlFor="receipt"
              style={{
                display: "block",
                border: previewUrl 
                  ? "2px solid var(--gold)" 
                  : "2px dashed var(--line)",
                borderRadius: "16px",
                padding: previewUrl ? "0" : "60px 30px",
                textAlign: "center",
                cursor: isUploading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                background: previewUrl ? "transparent" : "var(--cream)",
                overflow: "hidden"
              }}
            >
              {previewUrl ? (
                <div style={{ position: "relative" }}>
                  <img
                    src={previewUrl}
                    alt="Preview"
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: "400px",
                      objectFit: "contain",
                      borderRadius: "16px"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    background: "var(--gold)",
                    color: "var(--ink)",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    fontSize: "0.95rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    pointerEvents: "none"
                  }}>
                    <Upload size={18} /> Boshqasini tanlash
                  </div>
                </div>
              ) : (
                <div>
                  <Upload 
                    size={50} 
                    style={{ 
                      margin: "0 auto 20px",
                      color: "var(--gold-dark)",
                      opacity: 0.6
                    }} 
                  />
                  <div style={{ 
                    fontWeight: "600", 
                    fontSize: "1.1rem", 
                    marginBottom: "8px",
                    color: "var(--gold-dark)"
                  }}>
                    Chekni shu yerga tashlab tashlang yoki bosing
                  </div>
                  <div style={{ 
                    fontSize: "0.85rem", 
                    color: "var(--muted)"
                  }}>
                    JPG, PNG yoki WEBP (max 5MB)
                  </div>
                </div>
              )}
            </label>
          </div>

          {/* File info */}
          {receiptFile && (
            <div style={{
              padding: "18px 22px",
              background: "var(--cream)",
              borderRadius: "8px",
              marginBottom: "30px",
              display: "flex",
              alignItems: "center",
              gap: "15px"
            }}>
              <CheckCircle2 size={22} color="var(--gold-dark)" />
              <div style={{ fontSize: "0.9rem", color: "var(--ink)" }}>
                <div style={{ fontWeight: "600" }}>
                  {receiptFile.name}
                </div>
                <div style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "4px" }}>
                  {(receiptFile.size / 1024).toFixed(1)} KB
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!receiptFile || isUploading}
            style={{
              width: "100%",
              padding: "16px 24px",
              background: !receiptFile || isUploading ? "var(--line)" : "var(--gold)",
              color: "var(--ink)",
              border: "none",
              borderRadius: "8px",
              fontSize: "1.05rem",
              fontWeight: "600",
              cursor: !receiptFile || isUploading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              opacity: !receiptFile || isUploading ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (!(!receiptFile || isUploading)) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(166,124,69,0.3)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {isUploading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <div style={{
                  width: "18px",
                  height: "18px",
                  border: "2px solid var(--ink)",
                  borderTop: "2px solid transparent",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite"
                }} />
                Yuborilmoqda...
              </span>
            ) : (
              "Chekni yuborish"
            )}
          </button>

          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>

          <p style={{ 
            fontSize: "0.85rem", 
            color: "var(--muted)", 
            marginTop: "25px", 
            textAlign: "center",
            paddingTop: "20px",
            borderTop: "1px solid var(--line)"
          }}>
            Buyurtma: <strong style={{ color: "var(--ink)" }}>{orderNumber}</strong>
          </p>
        </div>
      </form>
    </div>
  );
}