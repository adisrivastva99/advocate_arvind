"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";

const steps = [
  { id: "personal", title: "Personal Info" },
  { id: "case", title: "Case Details" },
  { id: "situation", title: "Situation" },
  { id: "urgency", title: "Urgency" },
  { id: "budget", title: "Budget" },
  { id: "additional", title: "Additional" },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  caseType: string;
  category: string;
  primaryGoal: string;
  situation: string;
  noticeStatus: string;
  deadlines: string;
  budget: string;
  timeline: string;
  accommodations: string[];
  additionalInfo: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const contentVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.2 } },
};

const ConsultationForm = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    caseType: "",
    category: "",
    primaryGoal: "",
    situation: "",
    noticeStatus: "",
    deadlines: "",
    budget: "",
    timeline: "",
    accommodations: [],
    additionalInfo: "",
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAccommodation = (item: string) => {
    setFormData((prev) => {
      const items = [...prev.accommodations];
      if (items.includes(item)) {
        return { ...prev, accommodations: items.filter((f) => f !== item) };
      } else {
        return { ...prev, accommodations: [...items, item] };
      }
    });
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setApiError("");

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey || 
          serviceId === "your_service_id" || 
          templateId === "your_template_id" || 
          publicKey === "your_public_key") {
        console.log("MOCK SUBMISSION: EmailJS not configured. Form data:", formData);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSuccess(true);
        toast.success("Request Submitted (Demo Mode)", {
          description: "Configure EmailJS credentials to send actual emails.",
        });
        return;
      }

      const templateParams = {
        to_email: "kumararvind38010@gmail.com",
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || "Not provided",
        case_type: formData.caseType,
        category: formData.category,
        primary_goal: formData.primaryGoal,
        situation: formData.situation,
        notice_status: formData.noticeStatus,
        deadlines: formData.deadlines || "None mentioned",
        timeline: formData.timeline,
        budget: formData.budget,
        accommodations: formData.accommodations.length > 0 ? formData.accommodations.join(", ") : "None selected",
        additional_info: formData.additionalInfo || "None",
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      setApiError("Failed to submit the form. Please try again.");
      toast.error("Submission Failed", {
        description: "Failed to send the request. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Check if step is valid for next button
  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim() !== "" && formData.email.trim() !== "";
      case 1:
        return formData.caseType.trim() !== "" && formData.category !== "";
      case 2:
        return formData.primaryGoal !== "" && formData.situation.trim() !== "";
      case 3:
        return formData.noticeStatus !== "";
      case 4:
        return formData.budget !== "" && formData.timeline !== "";
      default:
        return true;
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-lg mx-auto py-16 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white rounded-3xl p-10 shadow-xl flex flex-col items-center border border-[#00E5FF]/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#00E5FF]/5 to-transparent pointer-events-none" />
          
          <div className="w-24 h-24 bg-[#00E5FF]/10 text-[#00B8CC] rounded-full flex items-center justify-center mb-6 ring-4 ring-[#00E5FF]/20 relative z-10">
            <Check className="h-12 w-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4 relative z-10">Request Submitted</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-sm relative z-10">
            Thank you for your time. Your case will be reviewed soon.
          </p>
          <Button 
            onClick={() => router.push('/')}
            className="bg-[#00E5FF] hover:bg-[#00B8CC] text-black font-semibold rounded-2xl px-8 py-6 text-sm hover:scale-105 transition-all shadow-[0_4px_20px_rgba(0,229,255,0.2)] md:text-base relative z-10"
          >
            Return to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto py-8">
      {/* Progress indicator */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between mb-2">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className={cn(
                  "w-4 h-4 rounded-full cursor-pointer transition-colors duration-300",
                  index < currentStep
                    ? "bg-[#00E5FF]"
                    : index === currentStep
                      ? "bg-[#00E5FF] ring-4 ring-[#00E5FF]/20"
                      : "bg-slate-600",
                )}
                onClick={() => {
                  if (index <= currentStep) {
                    setCurrentStep(index);
                  }
                }}
                whileTap={{ scale: 0.95 }}
              />
              <motion.span
                className={cn(
                  "text-xs mt-1.5 hidden sm:block",
                  index === currentStep
                    ? "text-[#00E5FF] font-medium"
                    : "text-slate-400",
                )}
              >
                {step.title}
              </motion.span>
            </motion.div>
          ))}
        </div>
        <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full bg-[#00E5FF]"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Form card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="border shadow-md rounded-3xl overflow-hidden bg-white text-slate-900 border-none">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={contentVariants}
              >
                {/* Step 1: Personal Info */}
                {currentStep === 0 && (
                  <>
                    <CardHeader>
                      <CardTitle>Client Information</CardTitle>
                      <CardDescription>
                        Please provide your contact details securely.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="Your full legal name"
                          value={formData.name}
                          onChange={(e) =>
                            updateFormData("name", e.target.value)
                          }
                          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            updateFormData("email", e.target.value)
                          }
                          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="phone">
                          Phone Number (Optional)
                        </Label>
                        <Input
                          id="phone"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={(e) =>
                            updateFormData("phone", e.target.value)
                          }
                          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                    </CardContent>
                  </>
                )}

                {/* Step 2: Case Details */}
                {currentStep === 1 && (
                  <>
                    <CardHeader>
                      <CardTitle>Case Details</CardTitle>
                      <CardDescription>
                        Provide a high-level categorization of your legal matter.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="caseType">
                          What type of case is this? *
                        </Label>
                        <Input
                          id="caseType"
                          placeholder="e.g. Property Dispute, Bail Application, Contract Review"
                          value={formData.caseType}
                          onChange={(e) =>
                            updateFormData("caseType", e.target.value)
                          }
                          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>

                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="category">
                          Which broad category fits best? *
                        </Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) =>
                            updateFormData("category", value)
                          }
                        >
                          <SelectTrigger
                            id="category"
                            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          >
                            <SelectValue placeholder="Select a legal category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="criminal">Criminal Defense</SelectItem>
                            <SelectItem value="property">Property Litigation</SelectItem>
                            <SelectItem value="family">Family / Matrimonial</SelectItem>
                            <SelectItem value="corporate">Corporate / Contracts</SelectItem>
                            <SelectItem value="cyber">Cyber Crime</SelectItem>
                            <SelectItem value="civil">General Civil Dispute</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </motion.div>
                    </CardContent>
                  </>
                )}

                {/* Step 3: Situation */}
                {currentStep === 2 && (
                  <>
                    <CardHeader>
                      <CardTitle>Legal Situation</CardTitle>
                      <CardDescription>
                        Explain the core issue you are facing. All information is confidential.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label>
                          What is your primary goal? *
                        </Label>
                        <RadioGroup
                          value={formData.primaryGoal}
                          onValueChange={(value) =>
                            updateFormData("primaryGoal", value)
                          }
                          className="space-y-2"
                        >
                          {[
                            { value: "defend", label: "Defend against charges/lawsuit" },
                            { value: "file", label: "File a lawsuit / Send Legal Notice" },
                            { value: "draft", label: "Draft or Review Legal Documents" },
                            { value: "advice", label: "Seek General Legal Advice" },
                            { value: "bail", label: "Acquire Anticipatory/Regular Bail" },
                          ].map((goal, index) => (
                            <motion.div
                              key={goal.value}
                              className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-slate-50 transition-colors"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              transition={{ duration: 0.2 }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                transition: {
                                  delay: 0.1 * index,
                                  duration: 0.3,
                                },
                              }}
                            >
                              <RadioGroupItem
                                value={goal.value}
                                id={`goal-${index + 1}`}
                              />
                              <Label
                                htmlFor={`goal-${index + 1}`}
                                className="cursor-pointer w-full"
                              >
                                {goal.label}
                              </Label>
                            </motion.div>
                          ))}
                        </RadioGroup>
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="situation">
                          Please briefly describe your situation *
                        </Label>
                        <Textarea
                          id="situation"
                          placeholder="Summarize the facts and background of your matter..."
                          value={formData.situation}
                          onChange={(e) =>
                            updateFormData("situation", e.target.value)
                          }
                          className="min-h-[80px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                    </CardContent>
                  </>
                )}

                {/* Step 4: Urgency */}
                {currentStep === 3 && (
                  <>
                    <CardHeader>
                      <CardTitle>Urgency & Status</CardTitle>
                      <CardDescription>
                        Help us understand how quickly we need to act.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label>
                          Has a legal notice been sent or received? *
                        </Label>
                        <RadioGroup
                          value={formData.noticeStatus}
                          onValueChange={(value) =>
                            updateFormData("noticeStatus", value)
                          }
                          className="space-y-2"
                        >
                          {[
                            { value: "received", label: "Yes - We Received a Notice/Summons" },
                            { value: "sent", label: "Yes - We Sent a Notice" },
                            { value: "none", label: "No - Just seeking advice/preparing" },
                            { value: "na", label: "Not Applicable" },
                          ].map((status, index) => (
                            <motion.div
                              key={status.value}
                              className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-slate-50 transition-colors"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              transition={{ duration: 0.2 }}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                transition: {
                                  delay: 0.1 * index,
                                  duration: 0.3,
                                },
                              }}
                            >
                              <RadioGroupItem
                                value={status.value}
                                id={`status-${index + 1}`}
                              />
                              <Label
                                htmlFor={`status-${index + 1}`}
                                className="cursor-pointer w-full"
                              >
                                {status.label}
                              </Label>
                            </motion.div>
                          ))}
                        </RadioGroup>
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="deadlines">
                          Are there any upcoming court dates or deadlines?
                        </Label>
                        <Textarea
                          id="deadlines"
                          placeholder="List any known dates for hearings or deadlines..."
                          value={formData.deadlines}
                          onChange={(e) =>
                            updateFormData("deadlines", e.target.value)
                          }
                          className="min-h-[80px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                    </CardContent>
                  </>
                )}

                {/* Step 5: Budget & Timeline */}
                {currentStep === 4 && (
                  <>
                    <CardHeader>
                      <CardTitle>Budget & Timeline</CardTitle>
                      <CardDescription>
                        Ensuring our services align with your expectations.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="budget">
                          Expected Legal Budget Range *
                        </Label>
                        <Select
                          value={formData.budget}
                          onValueChange={(value) =>
                            updateFormData("budget", value)
                          }
                        >
                          <SelectTrigger
                            id="budget"
                            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          >
                            <SelectValue placeholder="Select your budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-25k">Under ₹25,000</SelectItem>
                            <SelectItem value="25k-50k">₹25,000 - ₹50,000</SelectItem>
                            <SelectItem value="50k-1lakh">₹50,000 - ₹1 Lakh</SelectItem>
                            <SelectItem value="over-1lakh">Over ₹1 Lakh</SelectItem>
                            <SelectItem value="unsure">Not sure / Depends on case</SelectItem>
                          </SelectContent>
                        </Select>
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label>When do you need us to act? *</Label>
                        <RadioGroup
                          value={formData.timeline}
                          onValueChange={(value) =>
                            updateFormData("timeline", value)
                          }
                          className="space-y-2"
                        >
                          {[
                            { value: "asap", label: "ASAP - Emergency" },
                            { value: "1-week", label: "Within 1 week" },
                            { value: "1-month", label: "Within 1 month" },
                            { value: "flexible", label: "Flexible" },
                          ].map((time, index) => (
                            <motion.div
                              key={time.value}
                              className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-slate-50 transition-colors"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              transition={{ duration: 0.2 }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                transition: {
                                  delay: 0.1 * index,
                                  duration: 0.3,
                                },
                              }}
                            >
                              <RadioGroupItem
                                value={time.value}
                                id={`time-${index + 1}`}
                              />
                              <Label
                                htmlFor={`time-${index + 1}`}
                                className="cursor-pointer w-full"
                              >
                                {time.label}
                              </Label>
                            </motion.div>
                          ))}
                        </RadioGroup>
                      </motion.div>
                    </CardContent>
                  </>
                )}

                {/* Step 6: Additional Requirements */}
                {currentStep === 5 && (
                  <>
                    <CardHeader>
                      <CardTitle>Accommodations & Final Notes</CardTitle>
                      <CardDescription>
                        Any other specific needs for your representation?
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label>Which services do you require? (Select all that apply)</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {[
                            "Virtual Consultation",
                            "In-Person Meeting",
                            "Court Representation",
                            "Document Drafting",
                            "Bail Assistance",
                            "Mediation/Arbitration",
                            "Police Station Assistance",
                            "Translation Services",
                          ].map((feature, index) => (
                            <motion.div
                              key={feature}
                              className="flex items-center space-x-2 rounded-md border p-3 cursor-pointer hover:bg-slate-50 transition-colors"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              transition={{ duration: 0.2 }}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                transition: {
                                  delay: 0.05 * index,
                                  duration: 0.3,
                                },
                              }}
                              onClick={() =>
                                toggleAccommodation(feature.toLowerCase())
                              }
                            >
                              <Checkbox
                                id={`feature-${feature}`}
                                checked={formData.accommodations.includes(
                                  feature.toLowerCase(),
                                )}
                                onCheckedChange={() =>
                                  toggleAccommodation(feature.toLowerCase())
                                }
                              />
                              <Label
                                htmlFor={`feature-${feature}`}
                                className="cursor-pointer w-full"
                              >
                                {feature}
                              </Label>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                      <motion.div variants={fadeInUp} className="space-y-2">
                        <Label htmlFor="additionalInfo">
                          Anything else we should know?
                        </Label>
                        <Textarea
                          id="additionalInfo"
                          placeholder="Your questions, concerns or details..."
                          value={formData.additionalInfo}
                          onChange={(e) =>
                            updateFormData("additionalInfo", e.target.value)
                          }
                          className="min-h-[80px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </motion.div>
                    </CardContent>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <CardFooter className="flex justify-end pt-6 pb-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  type="button"
                  onClick={
                    currentStep === steps.length - 1 ? () => setShowReviewModal(true) : nextStep
                  }
                  disabled={!isStepValid() || isSubmitting}
                  className={cn(
                    "flex items-center gap-1 transition-all duration-300 rounded-2xl",
                    currentStep === steps.length - 1 ? "bg-[#00E5FF] hover:bg-[#00B8CC] text-black font-semibold border-none shadow-[0_4px_20px_rgba(0,229,255,0.2)]" : "",
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      {currentStep === steps.length - 1 ? "Submit Request" : "Next"}
                      {currentStep === steps.length - 1 ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </>
                  )}
                </Button>
              </motion.div>
            </CardFooter>
          </div>
        </Card>
      </motion.div>

      {/* Step indicator */}
      <motion.div
        className="mt-4 text-center text-sm text-slate-300 opacity-80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
      </motion.div>

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewModal && !isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Review Your Details</h2>
              <p className="text-slate-500 mb-6">Please confirm that all your details are correct before submitting.</p>
              
              <div className="space-y-4 text-sm text-slate-700 bg-slate-50 border border-slate-100 p-6 rounded-2xl mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Name</strong> {formData.name}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Email</strong> {formData.email}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Phone</strong> {formData.phone || "N/A"}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Case Type</strong> {formData.caseType}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Category</strong> {formData.category}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Budget</strong> {formData.budget}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Timeline</strong> {formData.timeline}</div>
                  <div><strong className="text-slate-900 block text-xs uppercase tracking-wider mb-1">Notice Status</strong> {formData.noticeStatus}</div>
                  <div className="sm:col-span-2"><strong className="text-slate-900 block text-xs uppercase tracking-wider mt-2 mb-1">Goal</strong> {formData.primaryGoal}</div>
                  <div className="sm:col-span-2"><strong className="text-slate-900 block text-xs uppercase tracking-wider mt-2 mb-1">Situation</strong> <span className="whitespace-pre-wrap">{formData.situation}</span></div>
                  {formData.deadlines && <div className="sm:col-span-2"><strong className="text-slate-900 block text-xs uppercase tracking-wider mt-2 mb-1">Deadlines</strong> <span className="whitespace-pre-wrap">{formData.deadlines}</span></div>}
                  {formData.accommodations.length > 0 && <div className="sm:col-span-2"><strong className="text-slate-900 block text-xs uppercase tracking-wider mt-2 mb-1">Accommodations</strong> {formData.accommodations.join(", ")}</div>}
                  {formData.additionalInfo && <div className="sm:col-span-2"><strong className="text-slate-900 block text-xs uppercase tracking-wider mt-2 mb-1">Additional Info</strong> <span className="whitespace-pre-wrap">{formData.additionalInfo}</span></div>}
                </div>
              </div>

              {apiError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
                  {apiError}
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-2">
                <Button 
                  variant="outline" 
                  onClick={() => setShowReviewModal(false)} 
                  disabled={isSubmitting} 
                  className="rounded-2xl px-6"
                >
                  Go Back
                </Button>
                <Button 
                  onClick={handleFinalSubmit} 
                  disabled={isSubmitting}
                  className="bg-[#00E5FF] hover:bg-[#00B8CC] text-black font-semibold border-none shadow-[0_4px_20px_rgba(0,229,255,0.2)] rounded-2xl px-6 transition-all hover:scale-105"
                >
                  {isSubmitting ? (
                    <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Submitting...</>
                  ) : (
                    "Confirm & Submit"
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConsultationForm;
