import { useState, useEffect, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  ACADEMY_INFO,
  COURSES,
  buildWhatsAppMessage,
  type BatchSlot,
  type CourseItem,
} from '../data/academyData';

interface DemoBookingSectionProps {
  preselectedCourseId: string | null;
  preselectedBatchId: string | null;
}

interface FormErrors {
  studentName?: string;
  phone?: string;
  courseId?: string;
}

export function DemoBookingSection({
  preselectedCourseId,
  preselectedBatchId,
}: DemoBookingSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseId, setCourseId] = useState<string>(COURSES[2].id); // Default to Class 10 Board
  const [batchId, setBatchId] = useState<string>(COURSES[2].batches[0].id);
  const [mode, setMode] = useState<'Offline Classroom' | 'Online Live'>('Offline Classroom');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCourse: CourseItem =
    COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const selectedBatch: BatchSlot =
    selectedCourse.batches.find((b) => b.id === batchId) ?? selectedCourse.batches[0];

  // Sync preselection when user clicks "Book Demo for this Batch" from Courses section
  useEffect(() => {
    if (preselectedCourseId) {
      const targetCourse = COURSES.find((c) => c.id === preselectedCourseId);
      if (targetCourse) {
        setCourseId(targetCourse.id);
        const targetBatch =
          targetCourse.batches.find((b) => b.id === preselectedBatchId) ??
          targetCourse.batches[0];
        setBatchId(targetBatch.id);
        setSubmittedMessage(null);
      }
    }
  }, [preselectedCourseId, preselectedBatchId]);

  const handleCourseChange = (newCourseId: string) => {
    setCourseId(newCourseId);
    const nextCourse = COURSES.find((c) => c.id === newCourseId);
    if (nextCourse && nextCourse.batches.length > 0) {
      setBatchId(nextCourse.batches[0].id);
    }
    if (errors.courseId) {
      setErrors((prev) => ({ ...prev, courseId: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = studentName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (digitsOnly.length !== 10 || !/^[6-9]/.test(digitsOnly)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!courseId) {
      nextErrors.courseId = 'Please choose a class or course.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanDigits = phone.replace(/\D/g, '');
    const msg = buildWhatsAppMessage({
      studentName,
      phone: cleanDigits,
      courseTitle: selectedCourse.title,
      classLabel: selectedCourse.classLabel,
      batchTiming: `${selectedBatch.days} (${selectedBatch.time})`,
      mode,
      note,
    });
    setSubmittedMessage(msg);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedMessage(null);
    setStudentName('');
    setPhone('');
    setNote('');
    setErrors({});
    setCopied(false);
  };

  const whatsappUrl = submittedMessage
    ? `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(submittedMessage)}`
    : '#';

  return (
    <section id="demo" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-amber-700 mb-3">
              Free Trial Session · Direct WhatsApp Booking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
              Book a free demo class in 30 seconds
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Let your child attend one full regular session before deciding. Fill in the details
              and send your request directly to our WhatsApp desk for instant confirmation.
            </p>

            {/* Quick steps */}
            <ol className="mt-8 space-y-4 text-sm text-slate-700">
              <li className="grid grid-cols-[1.75rem_1fr] gap-2">
                <span className="font-semibold text-slate-900 tabular-nums">1.</span>
                <span>Select your child’s class, preferred batch timing, and classroom mode.</span>
              </li>
              <li className="grid grid-cols-[1.75rem_1fr] gap-2">
                <span className="font-semibold text-slate-900 tabular-nums">2.</span>
                <span>Tap “Prepare WhatsApp Booking” to review the pre-filled message.</span>
              </li>
              <li className="grid grid-cols-[1.75rem_1fr] gap-2">
                <span className="font-semibold text-slate-900 tabular-nums">3.</span>
                <span>Send it on WhatsApp — we reply with seat availability within 30 minutes.</span>
              </li>
            </ol>

            {/* Center address & direct call */}
            <div className="mt-10 pt-8 border-t border-slate-200 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-500 mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">{ACADEMY_INFO.addressLine1}</p>
                  <p className="text-slate-600">{ACADEMY_INFO.addressLine2}</p>
                  <p className="text-xs text-slate-500 mt-1">{ACADEMY_INFO.officeHours}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                <a
                  href={`tel:${ACADEMY_INFO.phoneTel}`}
                  className="font-semibold text-slate-900 hover:text-blue-700 transition-colors tabular-nums"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right booking form / WhatsApp confirmation card */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              {!submittedMessage ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Student Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (errors.studentName) {
                            setErrors((prev) => ({ ...prev, studentName: undefined }));
                          }
                        }}
                        placeholder="e.g. Rohan Verma"
                        autoComplete="name"
                        className={`w-full px-3.5 py-3 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                          errors.studentName
                            ? 'border-red-500 focus-visible:outline-red-500'
                            : 'border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        WhatsApp / Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 text-sm font-medium text-slate-600 bg-slate-100 border border-r-0 border-slate-300 rounded-l-lg">
                          +91
                        </span>
                        <input
                          id="parent-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setPhone(digits);
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder="9876543210"
                          autoComplete="tel-national"
                          className={`w-full px-3.5 py-3 text-sm bg-white border rounded-r-lg text-slate-900 placeholder:text-slate-400 tabular-nums transition-colors ${
                            errors.phone
                              ? 'border-red-500 focus-visible:outline-red-500'
                              : 'border-slate-300 focus:border-blue-700'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Course selector */}
                  <div>
                    <label
                      htmlFor="course-select"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Select Class / Course <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="course-select"
                      value={courseId}
                      onChange={(e) => handleCourseChange(e.target.value)}
                      className="w-full px-3.5 py-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-blue-700"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.classLabel} — {course.title} ({course.boards})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred batch timing radio grid */}
                  <fieldset>
                    <legend className="text-sm font-medium text-slate-800 mb-2">
                      Preferred Batch Timing
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedCourse.batches.map((batch) => {
                        const checked = selectedBatch.id === batch.id;
                        return (
                          <label
                            key={batch.id}
                            className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-blue-50/70 border-blue-700 text-slate-900'
                                : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="batch-timing"
                              value={batch.id}
                              checked={checked}
                              onChange={() => setBatchId(batch.id)}
                              className="mt-1 accent-blue-700"
                            />
                            <span className="text-xs sm:text-sm leading-snug">
                              <span className="block font-medium text-slate-900">{batch.days}</span>
                              <span className="block text-slate-500 tabular-nums mt-0.5">
                                {batch.time}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Learning mode toggle */}
                  <fieldset>
                    <legend className="text-sm font-medium text-slate-800 mb-2">
                      Preferred Mode
                    </legend>
                    <div className="inline-flex p-1 bg-slate-100 border border-slate-200/80 rounded-lg w-full sm:w-auto">
                      {(['Offline Classroom', 'Online Live'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setMode(option)}
                          className={`flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            mode === option
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  {/* Optional note */}
                  <div>
                    <label
                      htmlFor="student-note"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      School / Weak Subject <span className="text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="student-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. Needs extra help in Trigonometry & Physics numericals"
                      className="w-full px-3.5 py-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-green-700 hover:bg-green-800 rounded-lg transition-colors cursor-pointer min-h-[50px]"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Book Free Demo on WhatsApp
                    </button>
                    <p className="mt-2.5 text-center text-xs text-slate-500">
                      Opens a pre-filled WhatsApp message. No payment or spam calls.
                    </p>
                  </div>
                </form>
              ) : (
                /* Ready-to-send WhatsApp confirmation state */
                <div>
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                    <div>
                      <p className="text-sm font-semibold text-green-700 flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        WhatsApp message ready
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                        Send your demo request
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage(null)}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      Edit details
                    </button>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    Tap the green button below to open WhatsApp with your details already typed in.
                    You can also copy the message directly.
                  </p>

                  {/* Exact message preview */}
                  <pre className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 font-sans whitespace-pre-wrap leading-relaxed">
                    {submittedMessage}
                  </pre>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm sm:text-base font-semibold text-white bg-green-700 hover:bg-green-800 rounded-lg transition-colors min-h-[48px]"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Send on WhatsApp
                      <ExternalLink className="w-4 h-4 opacity-80" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[48px]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span>Demo desk: {ACADEMY_INFO.phoneDisplay}</span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Book another student
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
