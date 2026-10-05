import Link from "next/link";
import { CheckCircle2, CreditCard, Package, ArrowRight, Sparkles } from "lucide-react";
import { getI18n } from "@/lib/i18n-server";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; token?: string }>;
}) {
  const q = await searchParams;
  const { t } = await getI18n();
  const s = t.successPage;

  return (
    <main className="vimora-success">
      {/* Decorative background */}
      <div className="success-orb success-orb-one" />
      <div className="success-orb success-orb-two" />

      <section className="success-section">
        <div className="success-container">

          {/* Brand / eyebrow */}
          <div className="success-intro">
            <div className="success-symbol">
              <span />
              <CheckCircle2 size={34} strokeWidth={1.5} />
              <span />
            </div>

            <span className="success-eyebrow">
              {s.eyebrow}
            </span>

            <h1 className="success-title serif">
              {s.title}
            </h1>

            <p className="success-subtitle">
              {s.sub}
            </p>
          </div>

          {/* Progress */}
          <div className="success-progress">
            <div className="progress-step active">
              <div className="progress-dot">
                <CheckCircle2 size={16} />
              </div>
              <span>Buyurtma</span>
            </div>

            <div className="progress-line active" />

            <div className="progress-step current">
              <div className="progress-dot">
                <CreditCard size={16} />
              </div>
              <span>To‘lov</span>
            </div>

            <div className="progress-line" />

            <div className="progress-step">
              <div className="progress-dot">
                <Sparkles size={16} />
              </div>
              <span>Tayyor</span>
            </div>
          </div>

          {/* Main card */}
          <div className="success-card">

            {/* Order number */}
            <div className="order-card">
              <div className="order-label">
                <Package size={17} />
                <span>{s.numberLabel}</span>
              </div>

              <div className="order-number">
                {q.id || "—"}
              </div>

              <div className="order-caption">
                Buyurtmangiz muvaffaqiyatli qabul qilindi
              </div>
            </div>

            {/* Payment */}
            <div className="payment-card">

              <div className="payment-decoration payment-decoration-left">
                ✦
              </div>

              <div className="payment-decoration payment-decoration-right">
                ✦
              </div>

              <div className="payment-icon">
                <CreditCard size={28} strokeWidth={1.5} />
              </div>

              <span className="payment-eyebrow">
                KEYINGI QADAM
              </span>

              <h2 className="payment-title serif">
                Taklifnomangizni faollashtiring
              </h2>

              <p className="payment-description">
                To‘lovni amalga oshirgach, administrator buyurtmangizni
                tekshiradi va VIMORA taklifnomangizni tayyorlashni boshlaydi.
              </p>

              <Link
                href={`/payment/${q.id}?token=${q.token}`}
                className="payment-button"
              >
                <span>To‘lovga o‘tish</span>
                <ArrowRight size={18} />
              </Link>

              <div className="payment-note">
                <span className="note-dot" />
                Xavfsiz to‘lov tizimi
              </div>
            </div>

            {/* Secondary actions */}
            <div className="success-actions">
              <Link
                className="secondary-action"
                href={`/track-order?id=${q.id}&token=${q.token}`}
              >
                <span>
                  <strong>Buyurtmani kuzatish</strong>
                  <small>Buyurtma holatini tekshirish</small>
                </span>
                <ArrowRight size={18} />
              </Link>

              <Link
                className="secondary-action"
                href="/templates"
              >
                <span>
                  <strong>Taklifnomalarni ko‘rish</strong>
                  <small>Yana dizaynlarni kashf eting</small>
                </span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Bottom note */}
          <div className="success-note">
            <div className="success-note-icon">
              ✦
            </div>

            <div>
              <strong>Buyurtma raqamingizni saqlab qo‘ying</strong>
              <p>
                To‘lov va buyurtma holatini kuzatishda ushbu raqam sizga kerak bo‘ladi.
              </p>
            </div>
          </div>

          {/* Footer branding */}
          <div className="success-brand">
            <span>VIMORA</span>
            <i />
            <small>YOUR MOMENT, BEAUTIFULLY INVITED</small>
          </div>

        </div>
      </section>

      <style>{`
        .vimora-success {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(181, 145, 76, 0.10),
              transparent 34%
            ),
            var(--cream);
          color: var(--ink);
        }

        .success-section {
          position: relative;
          z-index: 2;
          padding: 120px 20px 80px;
        }

        .success-container {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
        }

        /* Decorative atmosphere */

        .success-orb {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(70px);
          opacity: .35;
        }

        .success-orb-one {
          top: 80px;
          left: -180px;
          background: rgba(181, 145, 76, .12);
        }

        .success-orb-two {
          right: -180px;
          bottom: 120px;
          background: rgba(56, 122, 91, .08);
        }

        /* Intro */

        .success-intro {
          text-align: center;
          margin-bottom: 46px;
        }

        .success-symbol {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 22px;
          color: var(--gold-dark);
        }

        .success-symbol span {
          width: 48px;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--gold)
          );
        }

        .success-symbol span:last-child {
          background: linear-gradient(
            90deg,
            var(--gold),
            transparent
          );
        }

        .success-eyebrow {
          display: block;
          margin-bottom: 12px;
          color: var(--gold-dark);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .22em;
          text-transform: uppercase;
        }

        .success-title {
          margin: 0;
          font-size: clamp(2.4rem, 7vw, 4.3rem);
          line-height: 1.05;
          font-weight: 500;
          letter-spacing: -.035em;
        }

        .success-subtitle {
          max-width: 540px;
          margin: 20px auto 0;
          color: var(--muted);
          font-size: 1rem;
          line-height: 1.8;
        }

        /* Progress */

        .success-progress {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 34px;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          min-width: 80px;
          color: var(--muted);
          font-size: .7rem;
          letter-spacing: .04em;
        }

        .progress-dot {
          width: 34px;
          height: 34px;
          border: 1px solid var(--line);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--cream);
        }

        .progress-step.active,
        .progress-step.current {
          color: var(--ink);
        }

        .progress-step.active .progress-dot {
          color: white;
          border-color: var(--gold-dark);
          background: var(--gold-dark);
        }

        .progress-step.current .progress-dot {
          color: var(--gold-dark);
          border-color: var(--gold);
          background: rgba(181, 145, 76, .08);
        }

        .progress-line {
          width: 70px;
          height: 1px;
          margin: 0 4px 23px;
          background: var(--line);
        }

        .progress-line.active {
          background: var(--gold);
        }

        /* Main */

        .success-card {
          position: relative;
          padding: 12px;
          border: 1px solid rgba(181, 145, 76, .18);
          border-radius: 26px;
          background: rgba(255,255,255,.48);
          box-shadow:
            0 25px 80px rgba(42, 48, 39, .08),
            inset 0 1px 0 rgba(255,255,255,.7);
          backdrop-filter: blur(12px);
        }

        /* Order */

        .order-card {
          padding: 34px 28px;
          text-align: center;
          border-radius: 18px;
          background: rgba(255,255,255,.72);
          border: 1px solid var(--line);
        }

        .order-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--muted);
          font-size: .72rem;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .order-number {
          margin-top: 13px;
          color: var(--gold-dark);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(1.6rem, 5vw, 2.25rem);
          font-weight: 600;
          letter-spacing: .12em;
          word-break: break-word;
        }

        .order-caption {
          margin-top: 8px;
          color: var(--muted);
          font-size: .82rem;
        }

        /* Payment */

        .payment-card {
          position: relative;
          overflow: hidden;
          margin-top: 12px;
          padding: 54px 42px 42px;
          text-align: center;
          border-radius: 18px;
          color: white;
          background:
            radial-gradient(
              circle at 50% 0%,
              rgba(255,255,255,.14),
              transparent 42%
            ),
            linear-gradient(
              135deg,
              var(--gold-dark),
              var(--gold)
            );
          box-shadow:
            0 18px 50px rgba(137, 101, 38, .18);
        }

        .payment-decoration {
          position: absolute;
          color: rgba(255,255,255,.35);
          font-size: 30px;
        }

        .payment-decoration-left {
          top: 28px;
          left: 32px;
        }

        .payment-decoration-right {
          right: 32px;
          bottom: 25px;
        }

        .payment-icon {
          width: 58px;
          height: 58px;
          margin: 0 auto 18px;
          border: 1px solid rgba(255,255,255,.35);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,.08);
        }

        .payment-eyebrow {
          display: block;
          margin-bottom: 10px;
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .2em;
          opacity: .8;
        }

        .payment-title {
          margin: 0;
          font-size: clamp(1.8rem, 5vw, 2.45rem);
          line-height: 1.15;
          font-weight: 500;
        }

        .payment-description {
          max-width: 530px;
          margin: 17px auto 28px;
          font-size: .92rem;
          line-height: 1.75;
          opacity: .9;
        }

        .payment-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          width: 100%;
          max-width: 390px;
          min-height: 56px;
          padding: 0 24px;
          border-radius: 999px;
          background: white;
          color: var(--gold-dark);
          font-size: .92rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 25px rgba(0,0,0,.13);
          transition:
            transform .25s ease,
            box-shadow .25s ease;
        }

        .payment-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(0,0,0,.18);
        }

        .payment-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 17px;
          font-size: .72rem;
          opacity: .72;
        }

        .note-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: white;
        }

        /* Actions */

        .success-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 12px;
        }

        .secondary-action {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          min-height: 76px;
          padding: 17px 19px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: rgba(255,255,255,.65);
          color: var(--ink);
          text-decoration: none;
          transition:
            transform .2s ease,
            border-color .2s ease,
            background .2s ease;
        }

        .secondary-action:hover {
          transform: translateY(-2px);
          border-color: rgba(181,145,76,.4);
          background: white;
        }

        .secondary-action strong {
          display: block;
          margin-bottom: 4px;
          font-size: .84rem;
        }

        .secondary-action small {
          color: var(--muted);
          font-size: .7rem;
        }

        .secondary-action svg {
          flex-shrink: 0;
          color: var(--gold-dark);
        }

        /* Note */

        .success-note {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          margin-top: 22px;
          padding: 22px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: rgba(255,255,255,.45);
        }

        .success-note-icon {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: var(--gold-dark);
          background: rgba(181,145,76,.10);
        }

        .success-note strong {
          display: block;
          margin-bottom: 4px;
          font-size: .8rem;
        }

        .success-note p {
          margin: 0;
          color: var(--muted);
          font-size: .76rem;
          line-height: 1.6;
        }

        /* Branding */

        .success-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 45px;
          color: var(--gold-dark);
        }

        .success-brand span {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1rem;
          letter-spacing: .18em;
        }

        .success-brand i {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--gold);
        }

        .success-brand small {
          color: var(--muted);
          font-size: .55rem;
          letter-spacing: .18em;
        }

        /* Mobile */

        @media (max-width: 640px) {
          .success-section {
            padding: 85px 14px 55px;
          }

          .success-intro {
            margin-bottom: 35px;
          }

          .success-title {
            font-size: 2.45rem;
          }

          .success-subtitle {
            font-size: .9rem;
          }

          .success-progress {
            transform: scale(.88);
            margin-left: -15px;
            margin-right: -15px;
          }

          .progress-line {
            width: 35px;
          }

          .success-card {
            padding: 8px;
            border-radius: 20px;
          }

          .order-card {
            padding: 27px 18px;
          }

          .payment-card {
            padding: 43px 20px 30px;
          }

          .payment-title {
            font-size: 1.75rem;
          }

          .payment-description {
            font-size: .84rem;
          }

          .success-actions {
            grid-template-columns: 1fr;
          }

          .success-note {
            padding: 18px;
          }

          .success-brand {
            flex-wrap: wrap;
            gap: 8px;
          }

          .success-brand small {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
