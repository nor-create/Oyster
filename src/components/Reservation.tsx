import React, { useState, useEffect } from 'react';
import type { Reservation as ReservationType } from '../types';
import { Calendar as CalendarIcon, Clock, Users, User, Phone, Mail, FileText, CheckCircle2, ChevronRight, ArrowLeft, Trash2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Reservation() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [existingBookings, setExistingBookings] = useState<ReservationType[]>([]);

  // Form States
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [course, setCourse] = useState('席のみ予約（当日お料理をご注文ください）');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [latestBooking, setLatestBooking] = useState<ReservationType | null>(null);

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Available times slots and courses definitions
  const timeSlots = [
    { value: '17:00', label: '17:00', status: '空きあり' },
    { value: '17:30', label: '17:30', status: '空きあり' },
    { value: '18:00', label: '18:00', status: '残りわずか' },
    { value: '18:30', label: '18:30', status: '混雑' },
    { value: '19:00', label: '19:00', status: '混雑' },
    { value: '19:30', label: '19:30', status: '残りわずか' },
    { value: '20:00', label: '20:00', status: '空きあり' },
    { value: '20:30', label: '20:30', status: '空きあり' },
    { value: '21:00', label: '21:00', status: '空きあり' },
  ];

  const courses = [
    { name: '席のみ予約（当日お料理をご注文ください）', desc: '当日ご自由にお好きな牡蠣料理や地酒をご注文いただくプランです。' },
    { name: '【極み】生牡蠣三昧＆創作フルコース（お一人様 6,500円）', desc: '全国選りすぐりの生牡蠣3種と、カキフライ、カンカン焼き、牡蠣土手鍋など看板料理が全て詰まった大人気コース。' },
    { name: '【ゆかり】店主お薦め旬の牡蠣堪能コース（お一人様 5,000円）', desc: '手軽に生牡蠣から名物料理、自家製オイル漬けなどの珍味まで愉しめる、お料理のみのスタンダードコース。' },
    { name: '【贅沢】120分飲み放題付 牡蠣鍋会食コース（お一人様 7,500円）', desc: '各種ご宴会に最適！当店特製の牡蠣鍋と新鮮生牡蠣に、オリジナル地酒「海風」を含む120分飲み放題が付いたプラン。' }
  ];

  // Load bookings from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('yukari_reservations');
    if (saved) {
      try {
        setExistingBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse reservations from localStorage');
      }
    }
  }, []);

  // Form Validation
  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!date) {
      tempErrors.date = 'ご希望の日付を選択してください。';
    } else {
      const selectedDate = new Date(date);
      if (selectedDate < today) {
        tempErrors.date = '本日以降の日付を選択してください。';
      }
    }

    if (!time) {
      tempErrors.time = 'ご希望の時間を選択してください。';
    }

    if (!name.trim()) {
      tempErrors.name = 'お名前（カナ）をご入力してください。';
    }

    if (!phone.trim()) {
      tempErrors.phone = 'お電話番号をご入力してください。';
    } else if (!/^\d{2,4}-\d{2,4}-\d{4}$/.test(phone) && !/^\d{10,11}$/.test(phone)) {
      tempErrors.phone = '有効な電話番号をご入力してください。（例: 090-1234-5678 または 0473001234）';
    }

    if (!email.trim()) {
      tempErrors.email = 'メールアドレスをご入力してください。';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = '有効なメールアドレスをご入力してください。';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep(2);
    }
  };

  const handleConfirmReservation = () => {
    const randomCode = `YKR-${date.replace(/-/g, '')}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    const newReservation: ReservationType = {
      id: randomCode,
      date,
      time,
      guests,
      name,
      phone,
      email,
      course,
      specialRequests,
      createdAt: new Date().toISOString()
    };

    const updatedBookings = [newReservation, ...existingBookings];
    setExistingBookings(updatedBookings);
    localStorage.setItem('yukari_reservations', JSON.stringify(updatedBookings));

    setLatestBooking(newReservation);
    setStep(3);

    // Reset Form Fields for next use
    setDate('');
    setTime('');
    setGuests(2);
    setCourse('席のみ予約（当日お料理をご注文ください）');
    setName('');
    setPhone('');
    setEmail('');
    setSpecialRequests('');
  };

  const handleCancelBooking = (bookingId: string) => {
    const isConfirmed = window.confirm('本当にこのご予約をキャンセルしてもよろしいですか？');
    if (isConfirmed) {
      const updated = existingBookings.filter((b) => b.id !== bookingId);
      setExistingBookings(updated);
      localStorage.setItem('yukari_reservations', JSON.stringify(updated));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 font-serif">
        <span className="text-gold-500 text-sm tracking-[0.25em] block">RESERVATION</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-widest text-white font-bold">オンラインご予約</h1>
        <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          24時間受付中。仮予約を登録後、お電話またはメールにて確定連絡を差し上げます。
        </p>
      </div>

      {/* Steps indicator */}
      {step < 3 && (
        <div className="max-w-xl mx-auto flex items-center justify-between text-xs tracking-wider font-serif pb-8 border-b border-gold-500/10">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono ${step === 1 ? 'bg-gold-500 text-navy-950 font-bold' : 'bg-navy-900 text-gray-400'}`}>1</span>
            <span className={step === 1 ? 'text-gold-400 font-bold' : 'text-gray-500'}>ご予約情報入力</span>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-700" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono ${step === 2 ? 'bg-gold-500 text-navy-950 font-bold' : 'bg-navy-900 text-gray-400'}`}>2</span>
            <span className={step === 2 ? 'text-gold-400 font-bold' : 'text-gray-500'}>内容のご確認</span>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-700" />
          <div className="flex items-center space-x-2">
            <span className="w-6 h-6 rounded-full flex items-center justify-center font-mono bg-navy-900 text-gray-500">3</span>
            <span className="text-gray-500">予約完了</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Booking Engine Form */}
        <div className="lg:col-span-8 bg-navy-950 border border-gold-500/15 p-6 sm:p-10 rounded-lg shadow-xl">
          <AnimatePresence mode="wait">
            {/* STEP 1: INPUT FORM */}
            {step === 1 && (
              <motion.form 
                key="form-step-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleNextStep}
                className="space-y-8 font-serif"
              >
                {/* 1. Date & Time Selection */}
                <div className="space-y-6">
                  <h3 className="text-base sm:text-lg text-gold-400 font-bold tracking-widest border-l-2 border-gold-500 pl-3">
                    1. 日時・人数をお選びください
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Date Input */}
                    <div className="space-y-2">
                      <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                        <CalendarIcon className="h-4 w-4 text-gold-500" />
                        <span>ご来店日 <span className="text-red-400">*</span></span>
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm font-mono"
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1 font-sans">{errors.date}</p>}
                    </div>

                    {/* Guests Select */}
                    <div className="space-y-2">
                      <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                        <Users className="h-4 w-4 text-gold-500" />
                        <span>ご来店人数 <span className="text-red-400">*</span></span>
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                        className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm"
                      >
                        {[...Array(10)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>{i + 1}名様</option>
                        ))}
                        <option value="11">11名以上（※ご要望欄に人数をご記載ください）</option>
                      </select>
                    </div>
                  </div>

                  {/* Time Slots selector */}
                  <div className="space-y-3">
                    <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                      <Clock className="h-4 w-4 text-gold-500" />
                      <span>ご希望時間 <span className="text-red-400">*</span></span>
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => setTime(slot.value)}
                          className={`p-3 rounded-sm border text-center transition-all ${
                            time === slot.value
                              ? 'bg-gold-500 border-gold-400 text-navy-950 font-bold'
                              : 'bg-navy-900/50 border-gold-500/15 text-gray-300 hover:border-gold-500/30'
                          }`}
                        >
                          <span className="block text-sm font-mono leading-none">{slot.label}</span>
                          <span className={`text-[8px] block mt-1.5 leading-none ${
                            slot.status === '空きあり' ? 'text-emerald-400' : slot.status === '残りわずか' ? 'text-amber-400' : 'text-red-400'
                          } ${time === slot.value ? 'text-navy-950 font-semibold' : ''}`}>
                            {slot.status}
                          </span>
                        </button>
                      ))}
                    </div>
                    {errors.time && <p className="text-red-400 text-xs mt-1 font-sans">{errors.time}</p>}
                  </div>
                </div>

                {/* 2. Course Pick */}
                <div className="space-y-4">
                  <h3 className="text-base sm:text-lg text-gold-400 font-bold tracking-widest border-l-2 border-gold-500 pl-3">
                    2. ご希望コース（コース予約のみ当日変更可）
                  </h3>

                  <div className="space-y-2.5">
                    {courses.map((c, idx) => (
                      <label 
                        key={idx}
                        className={`flex items-start gap-3 p-4 rounded border transition-colors cursor-pointer block ${
                          course === c.name
                            ? 'bg-gold-500/10 border-gold-500'
                            : 'bg-navy-900/20 border-gold-500/10 hover:border-gold-500/20'
                        }`}
                      >
                        <input
                          type="radio"
                          name="course"
                          value={c.name}
                          checked={course === c.name}
                          onChange={() => setCourse(c.name)}
                          className="mt-1 accent-gold-500 shrink-0"
                        />
                        <div className="space-y-1">
                          <span className="text-sm font-bold text-gray-100 block">{c.name}</span>
                          <span className="text-[11px] text-gray-400 block leading-relaxed">{c.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 3. Customer Info */}
                <div className="space-y-6">
                  <h3 className="text-base sm:text-lg text-gold-400 font-bold tracking-widest border-l-2 border-gold-500 pl-3">
                    3. お客様情報のご入力
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                        <User className="h-4 w-4 text-gold-500" />
                        <span>お名前（カタカナ） <span className="text-red-400">*</span></span>
                      </label>
                      <input
                        type="text"
                        placeholder="ヨシダ タロウ"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1 font-sans">{errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                        <Phone className="h-4 w-4 text-gold-500" />
                        <span>お電話番号 <span className="text-red-400">*</span></span>
                      </label>
                      <input
                        type="tel"
                        placeholder="090-1234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm font-mono"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1 font-sans">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                      <Mail className="h-4 w-4 text-gold-500" />
                      <span>メールアドレス <span className="text-red-400">*</span></span>
                    </label>
                    <input
                      type="email"
                      placeholder="tayori@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm font-mono"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-sans">{errors.email}</p>}
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2">
                    <label className="text-xs text-gold-300 tracking-wider flex items-center gap-1.5 font-bold">
                      <FileText className="h-4 w-4 text-gold-500" />
                      <span>ご要望事項・メッセージ（アレルギー等）</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="例：アレルギー等による食事制限の有無、お子様連れの有無、または特別なご要望がございましたらご記入ください。"
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full bg-navy-900 text-gray-200 p-3 rounded border border-gold-500/20 focus:outline-none focus:border-gold-500 text-sm"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 font-bold tracking-widest text-sm rounded shadow transition-all active:translate-y-[1px]"
                  >
                    ご予約内容の確認に進む
                  </button>
                  <p className="text-center text-[10px] text-gray-500 mt-3">
                    ※送信情報はSSLにより暗号化されます。ご安心ください。
                  </p>
                </div>
              </motion.form>
            )}

            {/* STEP 2: CONFIRMATION PANEL */}
            {step === 2 && (
              <motion.div 
                key="confirm-step-2"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8 font-serif"
              >
                <div className="space-y-3">
                  <h3 className="text-lg text-gold-400 font-bold tracking-widest border-l-2 border-gold-500 pl-3">
                    ご予約内容のご確認
                  </h3>
                  <p className="text-xs text-gray-400">
                    ご入力内容にお間違いがないかご確認の上、「この内容で仮予約する」ボタンを押してください。
                  </p>
                </div>

                <div className="bg-navy-900/40 border border-gold-500/25 rounded-md p-6 sm:p-8 space-y-4 text-sm divide-y divide-gold-500/10">
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">ご来店日</span>
                    <span className="col-span-2 text-gray-100 font-mono text-base font-semibold">{date}</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">ご予約時間</span>
                    <span className="col-span-2 text-gray-100 font-mono text-base font-semibold">{time}</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">ご人数</span>
                    <span className="col-span-2 text-gray-100">{guests}名様</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5 flex-col">
                    <span className="text-gold-300 font-bold">選択プラン</span>
                    <span className="col-span-2 text-gray-100 leading-relaxed font-semibold">{course}</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">お名前（カタカナ）</span>
                    <span className="col-span-2 text-gray-100">{name} 様</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">お電話番号</span>
                    <span className="col-span-2 text-gray-100 font-mono">{phone}</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5">
                    <span className="text-gold-300 font-bold">メールアドレス</span>
                    <span className="col-span-2 text-gray-100 font-mono">{email}</span>
                  </div>
                  {specialRequests && (
                    <div className="grid grid-cols-3 py-2.5">
                      <span className="text-gold-300 font-bold">ご要望等</span>
                      <span className="col-span-2 text-gray-300 whitespace-pre-wrap leading-relaxed">{specialRequests}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="sm:col-span-1 flex items-center justify-center space-x-1.5 py-4 bg-navy-900 border border-gold-500/20 hover:border-gold-500 text-gray-300 rounded-sm text-sm"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>戻って修正</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReservation}
                    className="sm:col-span-2 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 font-bold tracking-widest text-sm rounded-sm text-center shadow-lg active:translate-y-[1px]"
                  >
                    この内容で仮予約する
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: RESERVATION COMPLETED */}
            {step === 3 && latestBooking && (
              <motion.div 
                key="completed-step-3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8 font-serif py-8"
              >
                <div className="mx-auto w-16 h-16 bg-emerald-950 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="h-10 w-10" />
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl text-gold-400 font-bold tracking-widest">
                    ご予約を承りました
                  </h3>
                  <p className="text-sm text-gray-300">
                    ご予約ありがとうございます。仮予約が完了いたしました。
                  </p>
                  <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                    現在、お席の状況を最終確認しております。当店（047-300-1234）より、24時間以内にご指定のメールアドレスまたはお電話にて、ご予約完了の最終ご連絡を差し上げます。
                  </p>
                </div>

                {/* Generated booking credentials card */}
                <div className="max-w-md mx-auto bg-navy-900/50 border border-gold-500/20 p-6 rounded space-y-4">
                  <div className="flex justify-between items-center text-xs border-b border-gold-500/10 pb-3">
                    <span className="text-gray-400">ご予約管理コード</span>
                    <span className="font-mono text-gold-400 font-bold tracking-wider">{latestBooking.id}</span>
                  </div>
                  <dl className="space-y-2 text-xs text-left">
                    <div className="flex justify-between">
                      <dt className="text-gray-400">日付・時間</dt>
                      <dd className="text-gray-200 font-mono font-semibold">{latestBooking.date} / {latestBooking.time}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-400">人数</dt>
                      <dd className="text-gray-200">{latestBooking.guests} 名様</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-400">プラン</dt>
                      <dd className="text-gray-200 text-right line-clamp-1 max-w-[200px]">{latestBooking.course}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-8 py-3 bg-navy-900 hover:bg-navy-800 border border-gold-500/30 text-gold-400 text-xs tracking-widest uppercase rounded-sm"
                  >
                    新しく予約を作成する
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Reservation policy and active booking history list */}
        <div className="lg:col-span-4 space-y-8">
          {/* Reservation Policy instructions */}
          <div className="bg-navy-900/20 border border-gold-500/10 p-6 rounded-lg space-y-4 font-serif text-xs leading-relaxed text-gray-400">
            <h4 className="text-gold-400 font-bold text-sm border-b border-gold-500/20 pb-2 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>ご予約にあたっての注意事項</span>
            </h4>
            <ul className="list-disc list-inside space-y-2 text-[11px]">
              <li>
                こちらのフォームからの予約は<span className="text-gold-300 font-semibold">「仮受付」</span>となります。当店からの最終確認連絡をもちましてご予約確定となります。
              </li>
              <li>
                当日・前日の急なキャンセルやご人数変更については、お手数ですが直接お電話（047-300-1234）にてご連絡をお願いいたします。
              </li>
              <li>
                アレルギーや苦手な食材（生牡蠣は避けたい等）がございましたら、お気軽にご要望欄へご記載ください。調理方法等を変更して対応させていただきます。
              </li>
            </ul>
          </div>

          {/* Active Bookings list from localStorage */}
          <div className="bg-navy-900/30 border border-gold-500/15 p-6 rounded-lg space-y-4">
            <h3 className="font-serif text-sm font-semibold text-gold-400 border-l-2 border-gold-500 pl-2.5 tracking-wider">
              現在のマイご予約履歴 ({existingBookings.length})
            </h3>
            
            {existingBookings.length === 0 ? (
              <p className="text-xs text-gray-500 font-serif leading-relaxed text-center py-4">
                このブラウザで作成されたご予約はございません。
              </p>
            ) : (
              <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                {existingBookings.map((b) => (
                  <div 
                    key={b.id}
                    className="bg-navy-950 p-4 border border-gold-500/10 rounded space-y-2.5 font-serif text-xs relative"
                  >
                    <button
                      onClick={() => handleCancelBooking(b.id)}
                      className="absolute top-4 right-4 text-gray-500 hover:text-red-400"
                      title="キャンセル"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div>
                      <span className="text-[10px] bg-navy-900 text-gold-400 px-1.5 py-0.5 rounded font-mono block w-max mb-1">
                        {b.id}
                      </span>
                      <p className="font-mono text-gray-200 font-semibold">{b.date} / {b.time}</p>
                      <p className="text-gray-400 mt-1">{b.name} 様 ({b.guests}名)</p>
                      <p className="text-gray-500 mt-0.5 text-[11px] truncate">{b.course}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
