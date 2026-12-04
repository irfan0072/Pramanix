"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  FileText,
  Send,
  ShieldAlert,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SectionHeader } from "@/components/landing/section-header";
import {
  SafetyResult,
  type SafetyState,
} from "@/components/landing/safety-result";

type AskMode = "cited" | "abstain";
type MedicineKey = "amoxicillin" | "metformin" | "paracetamol";
type ConditionKey = "penicillinAllergy" | "egfr35" | "noKnown";

function evaluateSafety(
  medicine: MedicineKey,
  condition: ConditionKey
): SafetyState {
  if (medicine === "amoxicillin" && condition === "penicillinAllergy") {
    return "block";
  }
  if (medicine === "metformin" && condition === "egfr35") {
    return "check";
  }
  return "ok";
}

export function InteractivePreview() {
  const t = useTranslations("preview");

  // Ask & cite state
  const [askMode, setAskMode] = React.useState<AskMode>("cited");
  const [promptInput, setPromptInput] = React.useState("");
  const [sourceOpen, setSourceOpen] = React.useState(false);

  // Medicine safety state
  const [medicine, setMedicine] = React.useState<MedicineKey>("amoxicillin");
  const [condition, setCondition] =
    React.useState<ConditionKey>("penicillinAllergy");
  const safetyState = evaluateSafety(medicine, condition);

  // Patient record state
  const [otp, setOtp] = React.useState("123456");
  const [otpVerified, setOtpVerified] = React.useState(false);
  const [consent, setConsent] = React.useState(false);
  const [loadingVisits, setLoadingVisits] = React.useState(false);

  const visits = t.raw("patientTab.visits") as Array<{
    date: string;
    complaint: string;
    note: string;
  }>;

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = promptInput.toLowerCase();
    if (
      q.includes("herb") ||
      q.includes("ভেষজ") ||
      q.includes("unproven") ||
      q.includes("অপ্রমাণিত")
    ) {
      setAskMode("abstain");
    } else {
      setAskMode("cited");
    }
  };

  const handleVerifyOtp = () => {
    if (otp === "123456") {
      setOtpVerified(true);
    } else {
      toast.error(t("patientTab.otpInvalidToast"));
    }
  };

  const handleConsentChange = (checked: boolean) => {
    setConsent(checked);
    if (checked) {
      setLoadingVisits(true);
      toast.success(t("patientTab.consentGrantedToast"));
      window.setTimeout(() => setLoadingVisits(false), 350);
    } else {
      toast(t("patientTab.consentRevokedToast"));
    }
  };

  return (
    <section id="preview" className="py-14 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <Tabs defaultValue="ask" className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 p-1 sm:grid-cols-3">
            <TabsTrigger
              value="ask"
              data-testid="preview-tab-ask"
              className="py-2 text-sm"
            >
              {t("tabs.ask")}
            </TabsTrigger>
            <TabsTrigger
              value="safety"
              data-testid="preview-tab-safety"
              className="py-2 text-sm"
            >
              {t("tabs.safety")}
            </TabsTrigger>
            <TabsTrigger
              value="patient"
              data-testid="preview-tab-patient"
              className="py-2 text-sm"
            >
              {t("tabs.patient")}
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Ask and cite */}
          <TabsContent value="ask" className="mt-6">
            <Card className="rounded-[12px] border-border">
              <CardHeader className="flex flex-col gap-3">
                <CardTitle className="text-lg font-semibold">
                  {t("tabs.ask")}
                </CardTitle>
                <CardDescription>
                  {t("askTab.samplePromptLabel")}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={askMode === "cited" ? "default" : "outline"}
                    className="rounded-[10px]"
                    onClick={() => {
                      setAskMode("cited");
                      setPromptInput(t("askTab.citedQuestion"));
                    }}
                  >
                    {t("askTab.citedPreset")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={askMode === "abstain" ? "default" : "outline"}
                    className="rounded-[10px]"
                    onClick={() => {
                      setAskMode("abstain");
                      setPromptInput(t("askTab.abstainQuestion"));
                    }}
                  >
                    {t("askTab.abstainPreset")}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-6">
                <ScrollArea className="h-56 rounded-[12px] border border-border bg-secondary/35 p-4">
                  <div className="flex flex-col gap-4">
                    <div className="self-end rounded-[12px] rounded-tr-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                      {askMode === "cited"
                        ? t("askTab.citedQuestion")
                        : t("askTab.abstainQuestion")}
                    </div>

                    {askMode === "cited" ? (
                      <div className="rounded-[12px] rounded-tl-sm border border-border bg-card p-4 text-sm leading-relaxed text-foreground">
                        <p>{t("askTab.citedAnswer")}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <Sheet open={sourceOpen} onOpenChange={setSourceOpen}>
                            <SheetTrigger asChild>
                              <button
                                type="button"
                                className="inline-flex items-center"
                              >
                                <Badge
                                  variant="info"
                                  className="cursor-pointer gap-1.5 px-2.5 py-1 hover:bg-info/20"
                                >
                                  <FileText strokeWidth={1.5} />
                                  <span>{t("askTab.citedBadge")}</span>
                                </Badge>
                              </button>
                            </SheetTrigger>
                            <SheetContent className="w-full sm:max-w-md p-6">
                              <SheetHeader>
                                <SheetTitle>{t("askTab.sheetTitle")}</SheetTitle>
                                <SheetDescription>
                                  {t("askTab.sheetSubtitle")}
                                </SheetDescription>
                              </SheetHeader>
                              <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-foreground">
                                <p className="rounded-[12px] border border-border bg-secondary/50 p-4">
                                  {t("askTab.sheetBody")}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {t("askTab.sheetNote")}
                                </p>
                              </div>
                            </SheetContent>
                          </Sheet>
                        </div>
                      </div>
                    ) : (
                      <Alert variant="warning" className="rounded-[12px] p-4">
                        <ShieldAlert strokeWidth={1.5} aria-hidden="true" />
                        <AlertTitle>{t("askTab.abstainTitle")}</AlertTitle>
                        <AlertDescription>
                          {t("askTab.abstainBody")}
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </ScrollArea>

                <form
                  onSubmit={handleAskSubmit}
                  className="flex flex-col gap-3 sm:flex-row sm:items-end"
                >
                  <Textarea
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder={t("askTab.placeholder")}
                    rows={2}
                    className="min-h-12 flex-1 rounded-[10px]"
                    aria-label={t("askTab.placeholder")}
                  />
                  <Button type="submit" className="rounded-[10px]">
                    <Send data-icon="inline-start" strokeWidth={1.5} />
                    <span>{t("askTab.submit")}</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Medicine safety */}
          <TabsContent value="safety" className="mt-6">
            <Card className="rounded-[12px] border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {t("tabs.safety")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="medicine-select"
                      className="text-sm font-medium text-foreground"
                    >
                      {t("safetyTab.medicineLabel")}
                    </label>
                    <Select
                      value={medicine}
                      onValueChange={(v) => setMedicine(v as MedicineKey)}
                    >
                      <SelectTrigger
                        id="medicine-select"
                        className="w-full rounded-[10px]"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="amoxicillin">
                            {t("safetyTab.medicines.amoxicillin")}
                          </SelectItem>
                          <SelectItem value="metformin">
                            {t("safetyTab.medicines.metformin")}
                          </SelectItem>
                          <SelectItem value="paracetamol">
                            {t("safetyTab.medicines.paracetamol")}
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="condition-select"
                      className="text-sm font-medium text-foreground"
                    >
                      {t("safetyTab.conditionLabel")}
                    </label>
                    <Select
                      value={condition}
                      onValueChange={(v) => setCondition(v as ConditionKey)}
                    >
                      <SelectTrigger
                        id="condition-select"
                        className="w-full rounded-[10px]"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="penicillinAllergy">
                            {t("safetyTab.conditions.penicillinAllergy")}
                          </SelectItem>
                          <SelectItem value="egfr35">
                            {t("safetyTab.conditions.egfr35")}
                          </SelectItem>
                          <SelectItem value="noKnown">
                            {t("safetyTab.conditions.noKnown")}
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <SafetyResult
                  state={safetyState}
                  stateLabel={t(`safetyTab.states.${safetyState}`)}
                  title={t(`safetyTab.results.${safetyState}.title`)}
                  description={t(`safetyTab.results.${safetyState}.desc`)}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: Patient record */}
          <TabsContent value="patient" className="mt-6">
            <Card className="rounded-[12px] border-border">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {t("tabs.patient")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-secondary/35 p-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {t("patientTab.otpLabel")}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={(val) => setOtp(val)}
                        aria-label={t("patientTab.otpLabel")}
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                      <Button
                        type="button"
                        size="sm"
                        variant={otpVerified ? "secondary" : "default"}
                        onClick={handleVerifyOtp}
                        className="rounded-[10px]"
                      >
                        {otpVerified ? (
                          <CheckCircle2
                            data-icon="inline-start"
                            strokeWidth={1.5}
                          />
                        ) : null}
                        <span>
                          {otpVerified
                            ? t("patientTab.verifiedBadge")
                            : t("patientTab.verifyBtn")}
                        </span>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-border pt-4 md:border-t-0 md:pt-0">
                    <div className="flex flex-col">
                      <label
                        htmlFor="consent-switch"
                        className="text-sm font-medium text-foreground"
                      >
                        {t("patientTab.consentLabel")}
                      </label>
                      <span className="text-xs text-muted-foreground">
                        {t("patientTab.consentDesc")}
                      </span>
                    </div>
                    <Switch
                      id="consent-switch"
                      checked={consent}
                      onCheckedChange={handleConsentChange}
                      aria-label={t("patientTab.consentLabel")}
                    />
                  </div>
                </div>

                {otpVerified && consent ? (
                  loadingVisits ? (
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-10 w-full rounded-[10px]" />
                      <Skeleton className="h-12 w-full rounded-[10px]" />
                      <Skeleton className="h-12 w-full rounded-[10px]" />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {t("patientTab.tableTitle")}
                      </h3>
                      <div className="overflow-x-auto rounded-[12px] border border-border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>
                                {t("patientTab.tableHeaders.date")}
                              </TableHead>
                              <TableHead>
                                {t("patientTab.tableHeaders.complaint")}
                              </TableHead>
                              <TableHead>
                                {t("patientTab.tableHeaders.note")}
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {visits.map((v) => (
                              <TableRow key={v.date}>
                                <TableCell className="font-medium">
                                  {v.date}
                                </TableCell>
                                <TableCell>{v.complaint}</TableCell>
                                <TableCell className="text-muted-foreground">
                                  {v.note}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )
                ) : (
                  <Alert className="rounded-[12px] p-4">
                    <Lock strokeWidth={1.5} aria-hidden="true" />
                    <AlertDescription>
                      {t("patientTab.lockedHint")}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
