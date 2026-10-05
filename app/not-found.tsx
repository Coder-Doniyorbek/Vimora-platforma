import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="vimora-404">
      {/* Decorative background */}
      <div className="notfound-orb notfound-orb-left" />
      <div className="notfound-orb notfound-orb-right" />

      <div className="notfound-content">

        {/* Small brand */}
        <div className="notfound-brand">
          <span>VIMORA</span>
          <i />
          <small>INVITATIONS</small>
        </div>

        {/* Ornament */}
        <div className="notfound-ornament">
          <span />
          <Sparkles size={17} strokeWidth={1.4} />
          <span />
        </div>

        {/* 404 */}
        <div className="notfound-number serif">
          404
        </div>

        <span className="notfound-eyebrow">
          SAHIFA TOPILMADI
        </span>

        <h1 className="notfound-title serif">
          Bu sahifa hali<br />
          <em>bizning hikoyamizda yo‘q.</em>
        </h1>

        <p className="notfound-description">
          Siz izlayotgan havola mavjud emas, o‘chirilgan yoki
          boshqa manzilga ko‘chirilgan bo‘lishi mumkin.
        </p>

        {/* CTA */}
        <div className="notfound-actions">
          <Link href="/" className="notfound-primary">
            <ArrowLeft size={17} />
            <span>Bosh sahifaga qaytish</span>
          </Link>

          <Link href="/templates" className="notfound-secondary">
            Taklifnomalarni ko‘rish
          </Link>
        </div>

        {/* Bottom quote */}
        <div className="notfound-footer">
          <span className="footer-line" />
          <span className="footer-text">
            YOUR MOMENT, BEAUTIFULLY INVITED
          </span>
          <span className="footer-line" />
        </div>

      </div>

      <style>{`
        .vimora-404 {
          position: relative;
          min-height: 100vh;
          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 90px 20px;

          color: var(--ink);

          background:
            radial-gradient(
              circle at 50% 15%,
              rgba(201, 164, 92, 0.09),
              transparent 34%
            ),
            var(--cream);
        }

        /* Background atmosphere */

        .notfound-orb {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
          opacity: .35;
        }

        .notfound-orb-left {
          left: -220px;
          bottom: -100px;
          background: rgba(35, 75, 62, .10);
        }

        .notfound-orb-right {
          right: -220px;
          top: -100px;
          background: rgba(201, 164, 92, .12);
        }

        /* Main */

        .notfound-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 720px;

          text-align: center;
        }

        /* Brand */

        .notfound-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;

          margin-bottom: 42px;

          color: var(--gold-dark);
        }

        .notfound-brand span {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1rem;
          letter-spacing: .22em;
        }

        .notfound-brand i {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--gold);
        }

        .notfound-brand small {
          color: var(--muted);
          font-size: .55rem;
          letter-spacing: .20em;
        }

        /* Ornament */

        .notfound-ornament {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin-bottom: 18px;

          color: var(--gold-dark);
        }

        .notfound-ornament span {
          width: 55px;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(201,164,92,.7)
          );
        }

        .notfound-ornament span:last-child {
          background: linear-gradient(
            90deg,
            rgba(201,164,92,.7),
            transparent
          );
        }

        /* Number */

        .notfound-number {
          margin: 0;

          font-size: clamp(
            7rem,
            20vw,
            12rem
          );

          line-height: .8;

          font-weight: 400;

          letter-spacing: -.08em;

          color: transparent;

          -webkit-text-stroke: 1px rgba(181,145,76,.48);

          text-shadow:
            0 20px 50px rgba(35,75,62,.05);
        }

        /* Eyebrow */

        .notfound-eyebrow {
          display: block;

          margin-top: 28px;
          margin-bottom: 16px;

          color: var(--gold-dark);

          font-size: .68rem;
          font-weight: 700;

          letter-spacing: .28em;

          text-transform: uppercase;
        }

        /* Heading */

        .notfound-title {
          margin: 0;

          font-size: clamp(
            2.2rem,
            6vw,
            3.8rem
          );

          line-height: 1.12;

          font-weight: 500;

          letter-spacing: -.035em;
        }

        .notfound-title em {
          color: var(--gold-dark);
          font-style: italic;
          font-weight: 400;
        }

        /* Description */

        .notfound-description {
          max-width: 510px;

          margin: 20px auto 0;

          color: var(--muted);

          font-size: .95rem;

          line-height: 1.8;
        }

        /* Actions */

        .notfound-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;

          margin-top: 34px;
        }

        .notfound-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;

          min-height: 54px;

          padding: 0 27px;

          border-radius: 999px;

          background:
            linear-gradient(
              135deg,
              #18382f,
              #285143
            );

          color: white;

          font-size: .84rem;
          font-weight: 700;

          text-decoration: none;

          box-shadow:
            0 12px 30px rgba(24,56,47,.16);

          transition:
            transform .25s ease,
            box-shadow .25s ease;
        }

        .notfound-primary:hover {
          transform: translateY(-2px);

          box-shadow:
            0 16px 35px rgba(24,56,47,.22);
        }

        .notfound-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-height: 54px;

          padding: 0 24px;

          border: 1px solid rgba(181,145,76,.28);

          border-radius: 999px;

          background: rgba(255,255,255,.42);

          color: var(--gold-dark);

          font-size: .84rem;
          font-weight: 600;

          text-decoration: none;

          transition:
            transform .25s ease,
            background .25s ease,
            border-color .25s ease;
        }

        .notfound-secondary:hover {
          transform: translateY(-2px);

          background: white;

          border-color: rgba(181,145,76,.5);
        }

        /* Footer */

        .notfound-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          margin-top: 62px;
        }

        .footer-line {
          width: 45px;
          height: 1px;

          background: var(--line);
        }

        .footer-text {
          color: var(--muted);

          font-size: .53rem;

          letter-spacing: .19em;
        }

        /* Mobile */

        @media (max-width: 640px) {

          .vimora-404 {
            padding: 65px 18px;
          }

          .notfound-brand {
            margin-bottom: 35px;
          }

          .notfound-number {
            font-size: 7rem;
          }

          .notfound-title {
            font-size: 2.25rem;
          }

          .notfound-description {
            font-size: .88rem;
          }

          .notfound-actions {
            flex-direction: column;
            width: 100%;
          }

          .notfound-primary,
          .notfound-secondary {
            width: 100%;
            max-width: 360px;
          }

          .notfound-footer {
            margin-top: 45px;
          }

          .footer-text {
            font-size: .48rem;
            letter-spacing: .12em;
          }

          .footer-line {
            width: 25px;
          }
        }
      `}</style>
    </main>
  );
}