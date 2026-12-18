import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type PointerEvent,
  type SVGProps,
} from "react";

import { FaLinkedinIn } from "react-icons/fa6";
import {
  SiDiscord,
  SiGmail,
  SiWhatsapp,
} from "react-icons/si";

import { ScrollReveal } from "./ScrollReveal";
import "./Contact.css";

type ContactId = "whatsapp" | "gmail" | "discord" | "linkedin";

type ContactItem = {
  id: ContactId;
  label: string;
  handle: string;
  href: string;
};

const contacts: ContactItem[] = [
  {
    id: "whatsapp",
    label: "whatsapp",
    handle: "send me a message",
    href: "https://wa.me/62895333624554",
  },
  {
    id: "gmail",
    label: "gmail",
    handle: "putrisalsabila101208@gmail.com",
    href: "mailto:putrisalsabila101208@gmail.com",
  },
  {
    id: "discord",
    label: "discord",
    handle: "@shasalaa",
    href: "https://discord.com/users/1365204712814546964",
  },
  {
    id: "linkedin",
    label: "linkedin",
    handle: "putri salsabila",
    href: "https://www.linkedin.com/in/putri-salsabila-30189b33a/",
  },
];

const iconFor: Record<
  ContactId,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  whatsapp: SiWhatsapp,
  gmail: SiGmail,
  discord: SiDiscord,
  linkedin: FaLinkedinIn,
};

const DRAG_RATIO = 0.65;
const FOLDER_RISE_RATIO = 0.204;

export function Contact() {
  const [open, setOpen] = useState(false);
  const [dragP, setDragP] = useState<number | null>(null);
  const [nudge, setNudge] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);

  const drag = useRef<{
    pointerId: number;
    startY: number;
    from: number;
    rise: number;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setDragP(null);
        drag.current = null;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);

    const stageWidth =
      stageRef.current?.getBoundingClientRect().width ?? 1000;

    drag.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      from: open ? 1 : 0,
      rise: stageWidth * FOLDER_RISE_RATIO,
    };

    setNudge(false);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = drag.current;

    if (!current || current.pointerId !== event.pointerId) return;

    const movement = current.startY - event.clientY;

    const progress =
      current.from + (movement * DRAG_RATIO) / current.rise;

    setDragP(Math.max(-0.03, Math.min(1.04, progress)));
  };

  const onPointerEnd = (event: PointerEvent<HTMLElement>) => {
    const current = drag.current;

    if (!current || current.pointerId !== event.pointerId) return;

    drag.current = null;
    setDragP(null);

    if (event.type !== "pointerup") return;

    const movement = current.startY - event.clientY;
    const progress =
      (movement * DRAG_RATIO) / current.rise;

    if (Math.abs(movement) < 5) {
      if (
        event.currentTarget.classList.contains("folder__tab")
      ) {
        setNudge(true);
      }

      return;
    }

    if (progress > 0.4) {
      setOpen(true);
    } else if (progress < -0.4) {
      setOpen(false);
    }
  };

  const dragProps = {
    onPointerDown,
    onPointerMove,
    onPointerUp: onPointerEnd,
    onPointerCancel: onPointerEnd,
  };
  
  return (
    <section
      id="contact"
      className="contact"
      aria-label="Contact"
    >
      <ScrollReveal variant="up">
        <div className="folders">
          <div
            ref={stageRef}
            className={[
              "folders__stage",
              open ? "is-open" : "",
              dragP !== null ? "is-dragging" : "",
              nudge ? "is-nudge" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={
              {
                "--p": dragP ?? (open ? 1 : 0),
              } as CSSProperties
            }
          >
            {/* Pink folder */}
            <div
              className="folder folder--sheet"
              onAnimationEnd={() => setNudge(false)}
            >
              <button
                type="button"
                className="folder__tab"
                aria-expanded={open}
                aria-controls="contact-panel"
                onClick={(event) => {
                  if (event.detail === 0) {
                    setOpen((previous) => !previous);
                  }
                }}
                {...dragProps}
              >
                HEREEE :O
              </button>

              <div
                className="folder__body"
                id="contact-panel"
                aria-hidden={!open}
              >
                <div
                  className="contact__top"
                  {...dragProps}
                >
                </div>

                <ul className="contact__list">
                  {contacts.map((contact) => {
                    const Icon = iconFor[contact.id];

                    return (
                      <li key={contact.id}>
                        <a
                          href={contact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact__link"
                          tabIndex={open ? 0 : -1}
                        >
                          <span className="contact__icon">
                            <Icon aria-hidden="true" />
                          </span>

                          <span className="contact__text">
                            <strong>{contact.label}</strong>
                            <small>{contact.handle}</small>
                          </span>

                          <span
                            className="contact__go"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Front lilac folder */}
            <div className="folder folder--front">
              <span className="folder__tab">
              ㋡ ㋡ ㋡ ㋡
              </span>

              <div className="folder__body">
                <h2 className="front__title">
                  <span>Let’s Work</span>
                  <span>Together!</span>
                </h2>
                
                <p className="front__hint">
                  <span
                    className="front__paw"
                    aria-hidden="true"
                  >
                    🐾
                  </span>

                  {open
                    ? "pull the pink folder down"
                    : "pull up the pink folder"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
