import DocNowLogo from "@/components/DocNowLogo";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Video, Shield, Clock, LogOut, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PatientInformationLinks } from "./PatientInformation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BookingAvailability from "@/components/BookingAvailability";
import { CONSULTATION_PRICE_AED } from "@/lib/booking-intake";
import doctorVideoCall from "@/assets/doctor-video-call.jpg";
import { useAccount } from "@/components/AccountProvider";
import { accountDestination } from "@/lib/account-access";
import { supabase } from "@/integrations/supabase/client";

const features = [
  { key: "videoConsultation", Icon: Video },
  { key: "licensedDoctors", Icon: Shield },
  { key: "quickAccess", Icon: Clock },
] as const;

const bookingSteps = ["step1", "step2", "step3"] as const;

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, access } = useAccount();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getPortalLabel = () => {
    if (access === "doctor") return t("header.doctorDashboard", "Doctor portal");
    if (access === "admin") return t("header.adminPortal", "Admin portal");
    return t("header.myVisits", "My visits");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-card">
        <div className="mx-auto max-w-[1200px] px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DocNowLogo />
            <div className="flex flex-wrap items-center gap-2">
              <LanguageSwitcher />
              {user ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(accountDestination(access || "patient"))}
                    className="font-medium gap-1.5 shadow-sm"
                  >
                    <User className="h-4 w-4 text-primary-ink" />
                    {getPortalLabel()}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4 me-1" />
                    {t("header.logout")}
                  </Button>
                </>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => navigate("/auth?as=patient")}>
                  {t("header.login")}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-card to-accent/25">
          <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-10 lg:grid-cols-[1fr_480px] lg:gap-16 lg:py-16">
            <div className="text-start">
              <h1 className="max-w-[17ch] text-4xl font-bold leading-[1.08] tracking-tight lg:text-[3.5rem]">
                {t("hero.title")}
              </h1>
              <Button onClick={() => navigate("/registration")} size="lg" className="mt-6 w-full sm:w-auto">
                <Video aria-hidden="true" />
                {t("hero.bookButton")}
              </Button>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("hero.bookingFee", { amount: CONSULTATION_PRICE_AED })}
              </p>
              <BookingAvailability className="mt-3 text-sm text-muted-foreground" />
            </div>

            <img
              src={doctorVideoCall}
              alt=""
              width={1024}
              height={1024}
              className="mx-auto aspect-square w-full max-w-[480px] rounded-lg"
            />
          </div>
        </section>

        <section className="border-y border-primary/30 bg-accent/55">
          <ul className="mx-auto grid max-w-[1200px] gap-y-6 px-4 py-8 sm:px-6 md:grid-cols-3 md:gap-x-6 md:py-10">
            {features.map(({ key, Icon }, index) => (
              <li key={key} className={index === 0 ? "" : "border-t border-border/40 pt-6 md:border-s md:border-t-0 md:ps-6 md:pt-0"}>
                <div className="flex items-start gap-3">
                  <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-foreground" />
                  <div>
                    <h2 className="text-lg font-bold">{t(`features.${key}.title`)}</h2>
                    <p className="mt-1 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                      {t(`features.${key}.description`)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-card">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:gap-12 md:py-16 lg:grid-cols-[1fr_480px] lg:gap-16">
            <div>
              <h2 className="mb-6 text-2xl font-bold">{t("howItWorks.title")}</h2>
              <ol className="list-decimal space-y-4 ps-5 marker:font-semibold marker:text-foreground">
                {bookingSteps.map(step => (
                  <li key={step} className="ps-2">
                    <h3 className="text-base font-bold">{t(`howItWorks.${step}.title`)}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t(`howItWorks.${step}.description`)}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="self-center border-t border-border/40 pt-6 md:border-s md:border-t-0 md:ps-8 md:pt-0">
              <h2 className="text-2xl font-bold">{t("howItWorks.security.title")}</h2>
              <p className="mt-2 max-w-[42ch] leading-relaxed text-muted-foreground">
                {t("howItWorks.security.description")}
              </p>
              <Button onClick={() => navigate("/registration")} variant="outline" className="mt-5">
                {t("howItWorks.getStarted")}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary-foreground text-background">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5 text-sm sm:px-6">
          <p>{t("footer.copyright")}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PatientInformationLinks linkClassName="text-inherit underline underline-offset-4 hover:decoration-2" />
            <button
              type="button"
              onClick={() => navigate("/auth?as=doctor")}
              className="text-inherit underline underline-offset-4 hover:decoration-2"
            >
              {t("header.doctorPortal")}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
