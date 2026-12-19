import "../sass/pages/contact-page.scss";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, EASE } from "../components/motion/Reveal";
import { SuccessModal } from "../components/SuccessModal";
// Emerald on the index cards (same photo as the live site's hero).
import heroImg from "../assets/images/contact/contact_intro_updated.webp";
// Ruby in tweezers (the repo's sharper copy of the wireframe image).
import rubyImg from "../assets/images/contact/contact_1.png";
// Sapphire brooch strip at the bottom of the page.
import sapphireImg from "../assets/images/contact/contact-sapphire-brooch.jpg";

// The Contact page (upgrade). Matches _handoff/wireframes/Contact*.dc.html
// The form sends to the same place as before, with the same fields.

// On this page "Get in touch" opens an email (confirmed: info@richa.com).
const CONTACT_EMAIL = "info@richa.com";
const FORM_ENDPOINT = "https://wander-server.vercel.app/api/richaContact";

type FormValues = {
  fullName: string;
  address: string;
  city: string;
  postCode: string;
  phoneNumber: string;
  email: string;
  message: string;
  checkTnc: boolean;
};

const Field = ({
  label,
  wide,
  error,
  children,
}: {
  label: string;
  wide?: boolean;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className={`ct-fl${wide ? " ct-fl--wide" : ""}${error ? " is-error" : ""}`}>
    <span>{label}</span>
    {children}
    {error && <em className="ct-err">{error}</em>}
  </label>
);

const StepHead = ({ num, label }: { num: string; label: string }) => (
  <div className="ct-step">
    <span className="ct-step__num">{num}</span>
    <span className="ct-step__label">{label}</span>
  </div>
);

export const Contact = (): JSX.Element => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.2));

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("body-no-scroll", showSuccessModal);
    return () => document.body.classList.remove("body-no-scroll");
  }, [showSuccessModal]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      fullName: "",
      address: "",
      city: "",
      postCode: "",
      phoneNumber: "",
      email: "",
      message: "",
      checkTnc: false,
    },
  });

  const onSubmit = useCallback(
    async (data: FormValues) => {
      setSending(true);
      try {
        const response = await axios.post(FORM_ENDPOINT, data);
        if (response.data.success) {
          setShowSuccessModal(true);
          reset();
        }
      } catch (e) {
        window.alert("There was an error while sending. Please try again.");
        console.log("There was an error while sending", e);
      } finally {
        setSending(false);
      }
    },
    [reset]
  );

  return (
    <main className="ct">
      {showSuccessModal && (
        <SuccessModal onClose={() => setShowSuccessModal(false)} />
      )}

      {/* ---------- hero ---------- */}
      <section className="ct-hero">
        <motion.div className="ct-hero__bg" style={{ y: heroY }}>
          <motion.img
            src={heroImg}
            alt=""
            initial={{ scale: reduce ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 9, ease: EASE }}
          />
          <div className="ct-hero__shade" />
        </motion.div>
        <motion.h1
          className="ct-hero__title"
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
        >
          CONTACT
        </motion.h1>
      </section>

      {/* ---------- get in touch + form ---------- */}
      <section className="ct-main">
        <div className="ct-side">
          <Reveal className="ct-intro">
            <div className="ct-intro__head">
              <span className="ct-eyebrow">CONTACT</span>
              <h2 className="ct-intro__title">GET IN TOUCH</h2>
            </div>
            <a className="ct-lnk" href={`mailto:${CONTACT_EMAIL}`}>
              <span className="ct-lnk__txt">{CONTACT_EMAIL}</span>
              <span className="ct-lnk__arr" aria-hidden="true">→</span>
            </a>
          </Reveal>
          <Reveal className="ct-ruby" delay={0.1}>
            <img
              src={rubyImg}
              alt="A pear-shaped red gemstone held in tweezers"
              loading="lazy"
            />
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form className="ct-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="ct-group">
              <StepHead num="01" label="ABOUT YOU" />
              <div className="ct-grid">
                <Field
                  label="FULL NAME"
                  wide
                  error={errors.fullName ? "Please add your name" : undefined}
                >
                  <input
                    className="ct-fld"
                    type="text"
                    placeholder="Full name"
                    autoComplete="name"
                    data-lpignore="true"
                    {...register("fullName", { required: true })}
                  />
                </Field>
                <Field label="ADDRESS" wide>
                  <input
                    className="ct-fld"
                    type="text"
                    placeholder="Address"
                    autoComplete="street-address"
                    {...register("address")}
                  />
                </Field>
                <Field label="CITY">
                  <input
                    className="ct-fld"
                    type="text"
                    placeholder="City"
                    autoComplete="address-level2"
                    {...register("city")}
                  />
                </Field>
                <Field label="POSTCODE">
                  <input
                    className="ct-fld"
                    type="text"
                    placeholder="Postcode"
                    autoComplete="postal-code"
                    {...register("postCode")}
                  />
                </Field>
                <Field label="CONTACT PHONE">
                  <input
                    className="ct-fld"
                    type="tel"
                    placeholder="Contact Phone"
                    autoComplete="tel"
                    {...register("phoneNumber")}
                  />
                </Field>
                <Field
                  label="E-MAIL"
                  error={errors.email ? "Please add a valid e-mail" : undefined}
                >
                  <input
                    className="ct-fld"
                    type="email"
                    placeholder="E-mail"
                    autoComplete="email"
                    {...register("email", {
                      required: true,
                      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    })}
                  />
                </Field>
              </div>
            </div>

            <div className="ct-group">
              <StepHead num="02" label="YOUR MESSAGE" />
              <Field label="MESSAGE">
                <textarea
                  className="ct-fld ct-fld--box"
                  placeholder="Message"
                  rows={5}
                  {...register("message")}
                />
              </Field>
            </div>

            <label className="ct-nda">
              <input
                className="ct-nda__input"
                type="checkbox"
                {...register("checkTnc")}
              />
              <span className="ct-nda__box" aria-hidden="true" />
              I want to protect my data by signing an NDA
            </label>

            <button type="submit" className="ct-btn" disabled={sending}>
              {sending ? "SENDING…" : "SEND MESSAGE"}
            </button>
          </form>
        </Reveal>
      </section>

      {/* ---------- sapphire strip ---------- */}
      <section className="ct-strip" aria-hidden="true">
        <img src={sapphireImg} alt="" loading="lazy" />
        <div className="ct-strip__shade" />
      </section>
    </main>
  );
};
