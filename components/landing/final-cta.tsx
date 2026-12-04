import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export function FinalCta() {
  const t = useTranslations("cta");

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Card className="rounded-[12px] border-0 bg-primary text-primary-foreground">
          <CardHeader className="items-center text-center">
            <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("title")}
            </CardTitle>
            <CardDescription className="max-w-xl text-base text-primary-foreground/85">
              {t("subtitle")}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pt-2">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-[10px]"
            >
              <Link href="/app/ask">
                <span>{t("button")}</span>
                <ArrowRight data-icon="inline-end" strokeWidth={1.5} />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
