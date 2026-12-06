import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { Check, ImagePlus, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/server-fns";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

const ITEM_OPTIONS = [
  "Wedding Garlands",
  "Hand Gajra",
  "Bridal Hair",
  "Haldi Jewellery",
  "Floral Dupatta",
  "Floral Umbrella",
  "Bouquet",
  "Petal Cones",
  "Festival Décor",
];

const OCCASIONS = [
  "Wedding",
  "Haldi",
  "Mehendi",
  "Engagement",
  "Baby shower",
  "Ganesh Utsav",
  "Sankranti",
  "Other",
];

const schema = z.object({
  name: z.string().min(2, "Please add your name"),
  phone: z.string().min(6, "A number to reach you on"),
  email: z
    .string()
    .refine((value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "Check the email address"),
  eventDate: z.string().optional(),
  location: z.string().optional(),
  occasion: z.string().optional(),
  colours: z.string().optional(),
  message: z.string().optional(),
});

const fieldClass =
  "w-full border-0 border-b border-plum/20 bg-transparent px-0 py-2.5 font-body text-[15px] text-plum placeholder:text-plum/35 focus:border-plum focus:outline-none focus:ring-0";

const labelClass = "font-heading text-[10px] uppercase tracking-[0.2em] text-plum/50";

export default function EnquiryForm({ defaultItem }) {
  const submit = useServerFn(submitEnquiry);
  const [selected, setSelected] = useState(defaultItem ? [defaultItem] : []);
  const [file, setFile] = useState(null);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      eventDate: "",
      location: "",
      occasion: "",
      colours: "",
      message: "",
    },
  });

  const toggleItem = (item) => {
    setSelected((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  const onSubmit = async (values) => {
    setFailure("");
    try {
      await submit({
        data: {
          ...values,
          items: selected,
          inspirationName: file ? file.name : "",
        },
      });
      setSent(true);
    } catch (error) {
      setFailure("That did not send. Please try again, or call us on " + PHONE_DISPLAY + ".");
    }
  };

  if (sent) {
    return (
      <div className="border border-gold/40 bg-card p-8 sm:p-10">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </span>
        <h2 className="mt-6 font-heading text-[26px] font-light leading-tight text-plum">
          Thank you, your enquiry is with Priyanka
        </h2>
        <p className="mt-3 font-body text-[15px] leading-[1.8] text-plum/70">
          You will hear back with flowers, ideas and a quote. If your date is close, calling is
          usually faster.
        </p>
        <a href={PHONE_TEL} className="btn-primary mt-7">
          Call {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  const chipOptions = [
    ...ITEM_OPTIONS,
    ...selected.filter((item) => !ITEM_OPTIONS.includes(item)),
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Name
          </label>
          <input id="name" className={fieldClass} placeholder="Your name" {...register("name")} />
          {errors.name && <p className="mt-1 font-body text-[12px] text-rose">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            className={fieldClass}
            placeholder="04xx xxx xxx"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 font-body text-[12px] text-rose">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={fieldClass}
            placeholder="you@email.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 font-body text-[12px] text-rose">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass} htmlFor="eventDate">
            Event date
          </label>
          <input id="eventDate" type="date" className={fieldClass} {...register("eventDate")} />
        </div>
        <div>
          <label className={labelClass} htmlFor="location">
            Suburb & state
          </label>
          <input
            id="location"
            className={fieldClass}
            placeholder="e.g. Parramatta, NSW"
            {...register("location")}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="occasion">
            Occasion
          </label>
          <select id="occasion" className={fieldClass} {...register("occasion")}>
            <option value="">Select an occasion</option>
            {OCCASIONS.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Items interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {chipOptions.map((item) => {
            const isOn = selected.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(item)}
                aria-pressed={isOn}
                className={`border px-3.5 py-2 font-heading text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isOn
                    ? "border-plum bg-plum text-ivory"
                    : "border-plum/20 text-plum/60 hover:border-plum/50 hover:text-plum"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="colours">
          Outfit colours
        </label>
        <input
          id="colours"
          className={fieldClass}
          placeholder="e.g. deep red and gold, or sage green"
          {...register("colours")}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          className={`${fieldClass} resize-none`}
          placeholder="Anything else about the day, the venue or the people you are dressing."
          {...register("message")}
        />
      </div>

      <div>
        <span className={labelClass}>Inspiration image</span>
        <label
          htmlFor="inspiration"
          className="mt-3 flex cursor-pointer items-center gap-3 border border-dashed border-plum/25 px-4 py-3 font-body text-[13px] text-plum/55 transition-colors hover:border-plum/50 hover:text-plum/80"
        >
          <ImagePlus className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
          {file ? file.name : "Add a photo of the outfit or a look you like"}
          <input
            id="inspiration"
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>
        <p className="mt-2 font-body text-[11px] text-plum/40">
          The file is not uploaded from this form yet. Bring it along when you call, or send it on
          when we reply.
        </p>
      </div>

      {failure && <p className="font-body text-[13px] text-rose">{failure}</p>}

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending
            </>
          ) : (
            "Send enquiry"
          )}
        </button>
        <a
          href={PHONE_TEL}
          className="link-underline font-heading text-[10px] uppercase tracking-[0.18em] text-plum/60 hover:text-plum"
        >
          Or call {PHONE_DISPLAY}
        </a>
      </div>
    </form>
  );
}