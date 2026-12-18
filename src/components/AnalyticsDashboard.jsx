
import React, { useState, useEffect, useRef } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
const Icon = {
  Chart: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
  Users: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>,
  TrendingUp: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
  TrendingDown: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" /></svg>,
  Filter: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>,
  Star: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  AlertTriangle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
  Download: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
  FileText: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>,
  Table: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /></svg>,
  Loader: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 animate-spin"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.2" fill="currentColor" stroke="none" /><path d="M12 3a9 9 0 019 9" /></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12" /></svg>,
  X: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>,
  Award: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></svg>,
};
function CircularProgress({ percent, size = 80, strokeWidth = 8, color = '#22d3ee', label, sublabel }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-1">
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={strokeWidth} />
          <circle
            cx={size / 2} cy={size / 2} r={radius} fill="none"
            stroke={color} strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: size < 80 ? 12 : 15, fontWeight: 700, color: color }}>{percent}%</span>
        </div>
      </div>
      {label && <p className="text-xs font-bold text-slate-300 text-center">{label}</p>}
      {sublabel && <p className="text-[10px] text-slate-500 text-center">{sublabel}</p>}
    </div>
  );
}
function AnimatedNumber({ value, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = value / 30;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(Math.round(start));
    }, 25);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{prefix}{display}{suffix}</span>;
}
function ProgressBar({ percent, color = 'bg-cyan-400', height = 'h-2.5', glow = false }) {
  return (
    <div className={`w-full ${height} bg-slate-800/80 rounded-full overflow-hidden`}>
      <div
        className={`h-full ${color} rounded-full transition-all duration-1000`}
        style={{
          width: `${percent}%`,
          boxShadow: glow ? `0 0 8px currentColor` : 'none',
        }}
      />
    </div>
  );
}
function RankBadge({ rank }) {
  const colors = ['#FFD700', '#C0C0C0', '#CD7F32'];
  const color = colors[rank - 1] || '#64748b';
  return (
    <div style={{
      width: 28, height: 28, borderRadius: '50%',
      background: `${color}22`, border: `2px solid ${color}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 11, fontWeight: 700, color, flexShrink: 0
    }}>
      {rank}
    </div>
  );
}

async function exportToExcel(stats, avgPrePercent, avgPostPercent, avgImprovement, categoryStats) {

  const XLSX = await import('xlsx-js-style');
  const OPTION_CHARS = ['A', 'B', 'C', 'D', 'E'];

  const wb = XLSX.utils.book_new();
  const now = new Date().toLocaleDateString('ar-EG');
  const funnelRate = stats.funnel.started > 0
    ? Math.round((stats.funnel.postDone / stats.funnel.started) * 100) : 0;
  const qsCmp = stats.questionsStats.filter(q => q.postApplicable);


  const COLOR = {

    correctDark: 'FF1B5E20',
    correctLight: 'FFD4EDDA',
    correctDark2: 'FF155724',
    correctLight2: 'FFC3E6CB',

    wrongDark: 'FF721C24',
    wrongLight: 'FFF8D7DA',
    wrongDark2: 'FF491217',
    wrongLight2: 'FFF1B0B7',

    naGray: 'FF6C757D',
    naGrayLight: 'FFF8F9FA',

    headerBg: 'FF2C3E50',
    headerFont: 'FFFFFFFF',

    titleBg: 'FF34495E',
    titleFont: 'FFFFFFFF',

    white: 'FFFFFFFF',
  };

  const makeCell = (value, bgColor = null, fontColor = 'FF000000', bold = false, wrapText = true) => ({
    v: value,
    t: typeof value === 'number' ? 'n' : 's',
    s: {
      font: { name: 'Arial', sz: 10, bold, color: { rgb: fontColor } },
      fill: bgColor ? { fgColor: { rgb: bgColor } } : { fgColor: { rgb: COLOR.white } },
      alignment: { horizontal: 'center', vertical: 'center', wrapText },
      border: {
        top: { style: 'thin', color: { rgb: 'FFD0D0D0' } },
        bottom: { style: 'thin', color: { rgb: 'FFD0D0D0' } },
        left: { style: 'thin', color: { rgb: 'FFD0D0D0' } },
        right: { style: 'thin', color: { rgb: 'FFD0D0D0' } },
      },
    },
  });

  const headerCell = (value) => makeCell(value, COLOR.headerBg, COLOR.headerFont, true, false);
  const titleCell = (value) => makeCell(value, COLOR.titleBg, COLOR.titleFont, true, false);
  const questionCell = (value) => ({
    ...makeCell(value, 'FFECF0F1', 'FF2C3E50', false, true),
    s: {
      ...makeCell(value).s,
      fill: { fgColor: { rgb: 'FFECF0F1' } },
      font: { name: 'Arial', sz: 10, bold: false, color: { rgb: 'FF2C3E50' } },
      alignment: { horizontal: 'right', vertical: 'center', wrapText: true },
    },
  });

  const answerCell = (text, isCorrect, isNA, phase) => {
    if (isNA) return makeCell(text, COLOR.naGrayLight, COLOR.naGray);
    if (phase === 'pre')
      return makeCell(text, isCorrect ? COLOR.correctLight : COLOR.wrongLight, isCorrect ? COLOR.correctDark : COLOR.wrongDark);
    return makeCell(text, isCorrect ? COLOR.correctLight2 : COLOR.wrongLight2, isCorrect ? COLOR.correctDark2 : COLOR.wrongDark2);
  };

  const symbolCell = (symbol, isCorrect, isNA, phase) => {
    if (isNA) return makeCell('—', COLOR.naGray, COLOR.naGrayLight, true);
    if (phase === 'pre')
      return makeCell(symbol, isCorrect ? COLOR.correctDark : COLOR.wrongDark, COLOR.headerFont, true);
    return makeCell(symbol, isCorrect ? COLOR.correctDark2 : COLOR.wrongDark2, COLOR.headerFont, true);
  };

  const buildSheet = (rows) => {
    const ws = {};
    let maxCol = 0;
    rows.forEach((row, r) => {
      row.forEach((cell, c) => {
        const addr = XLSX.utils.encode_cell({ r, c });
        ws[addr] = cell;
        if (c > maxCol) maxCol = c;
      });
    });
    ws['!ref'] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: maxCol } });
    return ws;
  };

  const summaryRows = [
    [titleCell('التقرير الرسمي لنظام استكشاف الذكاء البحثي'), makeCell('')],
    [makeCell(`تاريخ الإصدار: ${now}`, 'FFECF0F1'), makeCell('')],
    [makeCell(''), makeCell('')],
    [headerCell('أولاً: إجماليات الطلاب'), headerCell('')],
    [makeCell('إجمالي الطلاب المسجلين في النظام', 'FFECF0F1', 'FF2C3E50', false, false), makeCell(stats.totalStudents, 'FFECF0F1', 'FF2C3E50', true, false)],
    [makeCell('الطلاب الذين أنهوا التقييم المبدئي'), makeCell(stats.funnel.preDone)],
    [makeCell('الطلاب الذين أتموا التقييم النهائي'), makeCell(stats.funnel.postDone)],
    [makeCell('الطلاب الذين لم يكملوا الرحلة', COLOR.wrongLight, COLOR.wrongDark), makeCell(stats.funnel.started - stats.funnel.postDone, COLOR.wrongLight, COLOR.wrongDark, true)],
    [makeCell('   منهم: لم يكملوا التقييم المبدئي', COLOR.wrongLight, COLOR.wrongDark), makeCell(stats.funnel.started - stats.funnel.preDone, COLOR.wrongLight, COLOR.wrongDark, true)],
    [makeCell('   ومنهم: أكملوا المبدئي ولم يكملوا النهائي', COLOR.wrongLight, COLOR.wrongDark), makeCell(stats.funnel.preDone - stats.funnel.postDone, COLOR.wrongLight, COLOR.wrongDark, true)],
    [makeCell('معدل إتمام الرحلة الكاملة'), makeCell(`${funnelRate}%`, COLOR.correctLight, COLOR.correctDark, true)],
    [makeCell(''), makeCell('')],
    [headerCell('ثانياً: المتوسطات العامة'), headerCell('')],
    [makeCell('متوسط الإجابات الصحيحة — قبل الشرح'), makeCell(`${avgPrePercent}%`, COLOR.correctLight, COLOR.correctDark, true)],
    [makeCell('متوسط الإجابات الصحيحة — بعد الشرح'), makeCell(`${avgPostPercent}%`, COLOR.correctLight2, COLOR.correctDark2, true)],
    [makeCell('متوسط التحسن بعد الشرح'), makeCell(`${avgImprovement > 0 ? '+' : ''}${avgImprovement}%`, avgImprovement > 0 ? COLOR.correctLight : COLOR.wrongLight, avgImprovement > 0 ? COLOR.correctDark : COLOR.wrongDark, true)],
    [makeCell('إجمالي الأسئلة (منها أسئلة المقارنة بدون A)'), makeCell(`${stats.questionsStats.length} (${qsCmp.length})`)],
    [makeCell('أسئلة تحسّن أداؤها', COLOR.correctLight, COLOR.correctDark), makeCell(qsCmp.filter(q => q.improvement > 0).length, COLOR.correctLight, COLOR.correctDark, true)],
    [makeCell('أسئلة تراجع أداؤها', COLOR.wrongLight, COLOR.wrongDark), makeCell(qsCmp.filter(q => q.improvement < 0).length, COLOR.wrongLight, COLOR.wrongDark, true)],
    [makeCell('أسئلة بلا تغيير', COLOR.naGrayLight, COLOR.naGray), makeCell(qsCmp.filter(q => q.improvement === 0).length, COLOR.naGrayLight, COLOR.naGray, true)],
  ];
  const wsSummary = buildSheet(summaryRows);
  wsSummary['!cols'] = [{ wch: 45 }, { wch: 20 }];
  wsSummary['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 1 } }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'الملخص التنفيذي');

  const catRows = [
    [titleCell('تحليل الأداء حسب مستوى الصعوبة'), ...Array(6).fill(makeCell(''))],
    Array(7).fill(makeCell('')),
    ['المستوى', 'عدد الأسئلة', 'صح قبل %', 'غلط قبل %', 'صح بعد %', 'غلط بعد %', 'التحسن'].map(headerCell),
  ];
  ['A', 'B', 'C', 'S'].forEach(cat => {
    const label = cat === 'A' ? 'A — سهل' : cat === 'B' ? 'B — متوسط' : cat === 'C' ? 'C — صعب' : 'S — خاصة';
    const s = categoryStats[cat];
    if (s && s.count > 0 && s.hasPost) {
      const impColor = s.improvement > 0 ? COLOR.correctLight : s.improvement < 0 ? COLOR.wrongLight : COLOR.naGrayLight;
      const impFontC = s.improvement > 0 ? COLOR.correctDark : s.improvement < 0 ? COLOR.wrongDark : COLOR.naGray;
      catRows.push([
        makeCell(label, 'FFECF0F1', 'FF2C3E50', true),
        makeCell(s.count),
        makeCell(`${s.avgPre}%`, COLOR.correctLight, COLOR.correctDark),
        makeCell(`${100 - s.avgPre}%`, COLOR.wrongLight, COLOR.wrongDark),
        makeCell(`${s.avgPost}%`, COLOR.correctLight2, COLOR.correctDark2),
        makeCell(`${100 - s.avgPost}%`, COLOR.wrongLight2, COLOR.wrongDark2),
        makeCell(`${s.improvement > 0 ? '+' : ''}${s.improvement}%`, impColor, impFontC, true),
      ]);
    }
  });
  const wsCat = buildSheet(catRows);
  wsCat['!cols'] = [16, 14, 12, 12, 12, 12, 12].map(w => ({ wch: w }));
  wsCat['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }];
  XLSX.utils.book_append_sheet(wb, wsCat, 'تحليل مستويات الصعوبة');

  const getCatLabel = (cat) => cat === 'A' ? 'سهل' : cat === 'B' ? 'متوسط' : cat === 'C' ? 'صعب' : 'خاصة';
  const qHeaderLabels = ['#', 'السؤال', 'المستوى', 'صح قبل %', 'صح قبل عدد', 'غلط قبل عدد', 'إجمالي قبل', 'صح بعد %', 'صح بعد عدد', 'غلط بعد عدد', 'إجمالي بعد', 'التحسن'];
  const qRows = [
    [titleCell('تفاصيل الأسئلة — ملخص إحصائي'), ...Array(11).fill(makeCell(''))],
    Array(12).fill(makeCell('')),
    qHeaderLabels.map(headerCell),
    ...stats.questionsStats.map((q, i) => {
      const cat = q.category || 'A';
      const imp = q.improvement;
      const impColor = imp > 0 ? COLOR.correctLight : imp < 0 ? COLOR.wrongLight : COLOR.naGrayLight;
      const impFont = imp > 0 ? COLOR.correctDark : imp < 0 ? COLOR.wrongDark : COLOR.naGray;
      return [
        makeCell(i + 1),
        { ...questionCell(q.question?.ar || q.question || '') },
        makeCell(getCatLabel(cat), 'FFECF0F1', 'FF2C3E50'),
        makeCell(`${q.preStats.percent}%`, COLOR.correctLight, COLOR.correctDark),
        makeCell(q.preStats.correct, COLOR.correctLight, COLOR.correctDark),
        makeCell(q.preStats.total - q.preStats.correct, COLOR.wrongLight, COLOR.wrongDark),
        makeCell(q.preStats.total),
        makeCell(`${q.postStats.percent}%`, COLOR.correctLight2, COLOR.correctDark2),
        makeCell(q.postStats.correct, COLOR.correctLight2, COLOR.correctDark2),
        makeCell(q.postStats.total - q.postStats.correct, COLOR.wrongLight2, COLOR.wrongDark2),
        makeCell(q.postStats.total),
        makeCell(`${imp > 0 ? '+' : ''}${imp}%`, impColor, impFont, true),
      ];
    }),
  ];
  const wsQ = buildSheet(qRows);
  wsQ['!cols'] = [4, 50, 10, 10, 12, 12, 12, 10, 12, 12, 12, 10].map(w => ({ wch: w }));
  wsQ['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 11 } }];
  XLSX.utils.book_append_sheet(wb, wsQ, 'تفاصيل الأسئلة');

  const qs = stats.questionsStats;
  const topPreCorrect = [...qs].sort((a, b) => b.preStats.percent - a.preStats.percent).slice(0, 5);
  const topPostCorrect = [...qsCmp].sort((a, b) => b.postStats.percent - a.postStats.percent).slice(0, 5);
  const mostWrongPre = [...qs].sort((a, b) => a.preStats.percent - b.preStats.percent).slice(0, 5);
  const mostWrongPost = [...qsCmp].sort((a, b) => a.postStats.percent - b.postStats.percent).slice(0, 5);
  const mostImproved = [...qsCmp].sort((a, b) => b.improvement - a.improvement).slice(0, 5);

  const sectionTitle = (text, cols = 4) => {
    const cells = [titleCell(text), ...Array(cols - 1).fill(makeCell(''))];
    return cells;
  };
  const rankHeader4 = (labels) => labels.map(headerCell);

  const rankRows = [
    sectionTitle('التصنيفات والمؤشرات', 6),
    Array(6).fill(makeCell('')),

    sectionTitle('⬆ أعلى 5 أسئلة إجابة صحيحة — قبل الشرح', 4),
    rankHeader4(['#', 'السؤال', 'المستوى', 'نسبة الصح']),
    ...topPreCorrect.map((q, i) => [
      makeCell(i + 1), questionCell(q.question?.ar || q.question || ''), makeCell(getCatLabel(q.category), 'FFECF0F1'),
      makeCell(`${q.preStats.percent}%`, COLOR.correctLight, COLOR.correctDark, true),
    ]),
    Array(4).fill(makeCell('')),

    sectionTitle('⬆ أعلى 5 أسئلة إجابة صحيحة — بعد الشرح', 4),
    rankHeader4(['#', 'السؤال', 'المستوى', 'نسبة الصح']),
    ...topPostCorrect.map((q, i) => [
      makeCell(i + 1), questionCell(q.question?.ar || q.question || ''), makeCell(getCatLabel(q.category), 'FFECF0F1'),
      makeCell(`${q.postStats.percent}%`, COLOR.correctLight2, COLOR.correctDark2, true),
    ]),
    Array(4).fill(makeCell('')),

    sectionTitle('⬇ أكثر 5 أسئلة إجابة خاطئة — قبل الشرح', 4),
    rankHeader4(['#', 'السؤال', 'المستوى', 'نسبة الغلط']),
    ...mostWrongPre.map((q, i) => [
      makeCell(i + 1), questionCell(q.question?.ar || q.question || ''), makeCell(getCatLabel(q.category), 'FFECF0F1'),
      makeCell(`${100 - q.preStats.percent}%`, COLOR.wrongLight, COLOR.wrongDark, true),
    ]),
    Array(4).fill(makeCell('')),

    sectionTitle('⚠ أكثر 5 أسئلة إجابة خاطئة — بعد الشرح (تحتاج مراجعة)', 4),
    rankHeader4(['#', 'السؤال', 'المستوى', 'نسبة الغلط']),
    ...mostWrongPost.map((q, i) => [
      makeCell(i + 1), questionCell(q.question?.ar || q.question || ''), makeCell(getCatLabel(q.category), 'FFECF0F1'),
      makeCell(`${100 - q.postStats.percent}%`, COLOR.wrongLight2, COLOR.wrongDark2, true),
    ]),
    Array(6).fill(makeCell('')),

    sectionTitle('✨ أكثر 5 أسئلة تحسناً بعد الشرح', 6),
    ['#', 'السؤال', 'المستوى', 'قبل', 'بعد', 'التحسن'].map(headerCell),
    ...mostImproved.map((q, i) => [
      makeCell(i + 1), questionCell(q.question?.ar || q.question || ''), makeCell(getCatLabel(q.category), 'FFECF0F1'),
      makeCell(`${q.preStats.percent}%`, COLOR.correctLight, COLOR.correctDark),
      makeCell(`${q.postStats.percent}%`, COLOR.correctLight2, COLOR.correctDark2),
      makeCell(`+${q.improvement}%`, COLOR.correctLight2, COLOR.correctDark2, true),
    ]),
  ];
  const wsRank = buildSheet(rankRows);
  wsRank['!cols'] = [4, 55, 10, 12, 12, 12].map(w => ({ wch: w }));
  XLSX.utils.book_append_sheet(wb, wsRank, 'التصنيفات والمؤشرات');

  const { collection: col, getDocs: gd } = await import('firebase/firestore');
  const { db: firestore } = await import('../firebase/config');
  const sessionsSnap = await gd(col(firestore, 'sessions'));
  const sessions = [];
  sessionsSnap.forEach(d => sessions.push({ uid: d.id, ...d.data() }));

  const sortedSessions = sessions
    .filter(s =>
      (s.answers_pre && Object.keys(s.answers_pre).length > 0) ||
      (s.answers_post && Object.keys(s.answers_post).length > 0)
    )
    .sort((a, b) => new Date(b.lastUpdate || 0) - new Date(a.lastUpdate || 0));

  const preIds = new Set(stats.questionsStats.map(q => q.id));
  const postIds = new Set(stats.questionsStats.filter(q => q.category !== 'A').map(q => q.id));
  const preTotal = preIds.size;
  const postTotal = postIds.size;
  const countIn = (obj, ids) => obj ? Object.keys(obj).filter(k => ids.has(k)).length : 0;
  const toMs = (v) => {
    if (!v) return 0;
    if (v.toDate) return v.toDate().getTime() || 0;
    if (typeof v.seconds === 'number') return v.seconds * 1000;
    const t = new Date(v).getTime();
    return isNaN(t) ? 0 : t;
  };
  const fmtDate = (v) => { const t = toMs(v); return t ? new Date(t).toLocaleString('ar-EG') : '—'; };

  const ST = {
    none: { order: 0, label: 'لم يجب على أي سؤال', bg: COLOR.wrongLight, fg: COLOR.wrongDark },
    prePartial: { order: 1, label: 'بدأ المبدئي ولم يُرسله', bg: 'FFFFE5D0', fg: 'FF8A4B08' },
    odd: { order: 2, label: 'نهائي بدون مبدئي مكتمل (غير متسق)', bg: COLOR.naGrayLight, fg: COLOR.naGray },
    preOnly: { order: 3, label: 'أرسل المبدئي ولم يبدأ النهائي', bg: 'FFD1ECF1', fg: 'FF0C5460' },
    postPartial: { order: 4, label: 'بدأ النهائي ولم يُرسله', bg: 'FFFFF3CD', fg: 'FF856404' },
    full: { order: 5, label: 'أتم المبدئي والنهائي (أرسلهما)', bg: COLOR.correctLight, fg: COLOR.correctDark },
  };

  const studentRecords = sessions.map(s => {
    const preRaw = s.answers_pre ? Object.keys(s.answers_pre).length : 0;
    const postRaw = s.answers_post ? Object.keys(s.answers_post).length : 0;
    const preN = countIn(s.answers_pre, preIds);
    const postN = countIn(s.answers_post, postIds);
    const step = Number(s.currentStep) || 0;
    const preDone = step >= 2 || (preTotal > 0 && preN >= preTotal);
    const postDone = step >= 4 || (postTotal > 0 && postN >= postTotal);
    const status = preDone && postDone ? 'full'
      : preDone && postRaw > 0 ? 'postPartial'
        : preDone ? 'preOnly'
          : postRaw > 0 ? 'odd'
            : preRaw > 0 ? 'prePartial'
              : 'none';
    return { s, status, preRaw, postRaw, preN, postN, step };
  }).sort((a, b) => ST[a.status].order - ST[b.status].order
    || toMs(b.s.lastUpdate) - toMs(a.s.lastUpdate));

  const cnt = (k) => studentRecords.filter(r => r.status === k).length;
  const noPreAnswers = studentRecords.filter(r => r.preRaw === 0).length;
  const anyPreAnswers = studentRecords.filter(r => r.preRaw > 0).length;
  console.log('STATUS CHECK', {
    total: studentRecords.length, noPreAnswers, anyPreAnswers,
    none: cnt('none'), prePartial: cnt('prePartial'), odd: cnt('odd'),
    preOnly: cnt('preOnly'), postPartial: cnt('postPartial'), full: cnt('full'),
    preTotal, postTotal,
  });

  const sessionDetails = (s) => Object.entries(s)
    .filter(([k, v]) => !['uid', 'answers_pre', 'answers_post'].includes(k) && v !== null && v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : String(v)}`)
    .join(' | ')
    .slice(0, 30000);

  const stRows = [
    [titleCell('حالة كل الطلاب — تفصيل كامل'), ...Array(8).fill(makeCell(''))],
    Array(9).fill(makeCell('')),
    ['إجمالي الجلسات', 'بدون أي إجابة مبدئي', 'بدأ المبدئي ولم يُرسله', 'أرسل المبدئي فقط', 'بدأ النهائي ولم يُرسله', 'أتم الكل', 'غير متسق', '', ''].map(headerCell),
    [
      makeCell(studentRecords.length, 'FFECF0F1', 'FF2C3E50', true),
      makeCell(noPreAnswers, ST.none.bg, ST.none.fg, true),
      makeCell(cnt('prePartial'), ST.prePartial.bg, ST.prePartial.fg, true),
      makeCell(cnt('preOnly'), ST.preOnly.bg, ST.preOnly.fg, true),
      makeCell(cnt('postPartial'), ST.postPartial.bg, ST.postPartial.fg, true),
      makeCell(cnt('full'), ST.full.bg, ST.full.fg, true),
      makeCell(cnt('odd'), ST.odd.bg, ST.odd.fg, true),
      makeCell(''), makeCell(''),
    ],
    Array(9).fill(makeCell('')),
    ['#', 'معرّف الجلسة', 'الاسم', 'الحالة', `مبدئي (من ${preTotal})`, `نهائي (من ${postTotal})`, 'currentStep', 'آخر نشاط', 'باقي بيانات الجلسة'].map(headerCell),
    ...studentRecords.map((r, i) => {
      const st = ST[r.status];
      const name = r.s.name || r.s.studentName || r.s.fullName || r.s.displayName || r.s.email || '—';
      return [
        makeCell(i + 1),
        makeCell(String(r.s.uid)),
        makeCell(String(name)),
        makeCell(st.label, st.bg, st.fg, true),
        makeCell(r.preN),
        makeCell(r.postN),
        makeCell(r.step),
        makeCell(fmtDate(r.s.lastUpdate)),
        makeCell(sessionDetails(r.s), null, 'FF2C3E50', false, false),
      ];
    }),
  ];
  const wsStudents = buildSheet(stRows);
  wsStudents['!cols'] = [5, 30, 24, 36, 14, 14, 12, 24, 70].map(w => ({ wch: w }));
  wsStudents['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }];
  XLSX.utils.book_append_sheet(wb, wsStudents, 'حالة الطلاب');



  ['A', 'B', 'C', 'S'].forEach(cat => {
    const catLabel = cat === 'A' ? 'سهل' : cat === 'B' ? 'متوسط' : cat === 'C' ? 'صعب' : 'خاصة';
    const sheetName = `فئة ${cat} — ${catLabel}`;
    const catQuestions = stats.questionsStats.filter(q => (q.category || 'A') === cat);
    if (catQuestions.length === 0) return;

    const colsPerStudent = cat === 'A' ? 3 : 6;
    const totalCols = 1 + sortedSessions.length * colsPerStudent;
    const headerRow1 = [
      titleCell(`فئة ${cat} — ${catLabel} | عدد الأسئلة: ${catQuestions.length} | عدد الطلاب: ${sortedSessions.length}`),
      ...Array(totalCols - 1).fill(makeCell('')),
    ];

    const headerRow2 = [headerCell('السؤال')];
    sortedSessions.forEach((_, idx) => {
      const name = `طالب ${idx + 1}`;
      headerRow2.push(headerCell('ح'));
      headerRow2.push(headerCell(`${name} — قبل`));
      headerRow2.push(headerCell('ق'));
      if (cat !== 'A') {
        headerRow2.push(headerCell('ح'));
        headerRow2.push(headerCell(`${name} — بعد`));
        headerRow2.push(headerCell('ب'));
      }
    });

    const dataRows = catQuestions.map((q) => {
      const correctAnswerIdx = typeof q.correctAnswer === 'number'
        ? q.correctAnswer : parseInt(q.correctAnswer, 10);
      const optionsArr = Array.isArray(q.options)
        ? q.options : Object.values(q.options || {});

      const row = [questionCell(q.question?.ar || q.question || '')];

      sortedSessions.forEach((session) => {
        const preRaw = session.answers_pre?.[q.id];
        if (preRaw !== undefined && preRaw !== null) {
          const preIdx = parseInt(String(preRaw), 10);
          const preOpt = optionsArr[preIdx];
          const preChar = OPTION_CHARS[preIdx] || String(preRaw);
          const preOK = preIdx === correctAnswerIdx;
          row.push(symbolCell(preChar, preOK, false, 'pre'));
          row.push(answerCell(preOpt?.ar || preOpt?.en || preOpt || String(preRaw), preOK, false, 'pre'));
          row.push(symbolCell(preOK ? '✓' : '✗', preOK, false, 'pre'));
        } else {
          row.push(symbolCell('—', false, true, 'pre'));
          row.push(answerCell('لم يجب', false, true, 'pre'));
          row.push(symbolCell('—', false, true, 'pre'));
        }

        if (cat !== 'A') {
          const postRaw = session.answers_post?.[q.id];
          if (postRaw !== undefined && postRaw !== null) {
            const postIdx = parseInt(String(postRaw), 10);
            const postOpt = optionsArr[postIdx];
            const postChar = OPTION_CHARS[postIdx] || String(postRaw);
            const postOK = postIdx === correctAnswerIdx;
            row.push(symbolCell(postChar, postOK, false, 'post'));
            row.push(answerCell(postOpt?.ar || postOpt?.en || postOpt || String(postRaw), postOK, false, 'post'));
            row.push(symbolCell(postOK ? '✓' : '✗', postOK, false, 'post'));
          } else {
            row.push(symbolCell('—', false, true, 'post'));
            row.push(answerCell('لم يجب', false, true, 'post'));
            row.push(symbolCell('—', false, true, 'post'));
          }
        }
      });

      return row;
    });

    const ws = buildSheet([headerRow1, headerRow2, ...dataRows]);

    const colWidths = [{ wch: 50 }];
    sortedSessions.forEach(() => {
      colWidths.push({ wch: 5 });
      colWidths.push({ wch: 28 });
      colWidths.push({ wch: 5 });
      if (cat !== 'A') {
        colWidths.push({ wch: 5 });
        colWidths.push({ wch: 28 });
        colWidths.push({ wch: 5 });
      }
    });
    ws['!cols'] = colWidths;

    ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: totalCols - 1 } }];

    XLSX.utils.book_append_sheet(wb, ws, sheetName);
  });

  XLSX.writeFile(wb, `تقرير_نظام_الذكاء_البحثي_${Date.now()}.xlsx`);
}
export default function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [categoryStats, setCategoryStats] = useState({ A: null, B: null, C: null, S: null });
  const [stats, setStats] = useState({
    totalStudents: 0,
    funnel: { started: 0, preDone: 0, postDone: 0 },
    questionsStats: [],
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const qSnap = await getDocs(collection(db, 'questions'));
        const questions = [];
        qSnap.forEach(d => questions.push({ id: d.id, ...d.data() }));

        const sSnap = await getDocs(collection(db, 'sessions'));
        const sessions = [];
        sSnap.forEach(d => sessions.push(d.data()));

        const totalStudents = sessions.length;
        let preDone = 0, postDone = 0;
        const preIdSet = new Set(questions.map(q => q.id));
        const postIdSet = new Set(questions.filter(q => q.category !== 'A').map(q => q.id));
        const countIn = (obj, ids) => obj ? Object.keys(obj).filter(k => ids.has(k)).length : 0;
        sessions.forEach(s => {
          const step = Number(s.currentStep) || 0;
          if (step >= 2 || (preIdSet.size > 0 && countIn(s.answers_pre, preIdSet) >= preIdSet.size)) preDone++;
          if (step >= 4 || (postIdSet.size > 0 && countIn(s.answers_post, postIdSet) >= postIdSet.size)) postDone++;
        });

        const analyzedQuestions = questions.map(q => {
          let preCorrect = 0, preAnswered = 0, postCorrect = 0, postAnswered = 0;
          const correct = q.correctAnswer;
          sessions.forEach(s => {
            if (s.answers_pre?.[q.id] !== undefined) {
              preAnswered++;
              if (String(s.answers_pre[q.id]) === String(correct)) preCorrect++;
            }
            if (s.answers_post?.[q.id] !== undefined) {
              postAnswered++;
              if (String(s.answers_post[q.id]) === String(correct)) postCorrect++;
            }
          });
          const prePercent = preAnswered > 0 ? Math.round((preCorrect / preAnswered) * 100) : 0;
          const postPercent = postAnswered > 0 ? Math.round((postCorrect / postAnswered) * 100) : 0;
          return {
            ...q,
            preStats: { correct: preCorrect, total: preAnswered, percent: prePercent },
            postStats: { correct: postCorrect, total: postAnswered, percent: postPercent },
            postApplicable: q.category !== 'A',
            improvement: q.category !== 'A' ? postPercent - prePercent : 0,
          };
        });

        setStats({ totalStudents, funnel: { started: totalStudents, preDone, postDone }, questionsStats: analyzedQuestions });
        const cats = { A: [], B: [], C: [], S: [] };
        analyzedQuestions.forEach(q => {
          const c = q.category || 'A';
          if (cats[c]) cats[c].push(q);
        });
        const buildCatStats = (arr) => {
          const withPost = arr.filter(q => q.postApplicable);
          return {
            count: arr.length,
            hasPost: withPost.length > 0,
            avgPre: arr.length > 0 ? Math.round(arr.reduce((a, q) => a + q.preStats.percent, 0) / arr.length) : 0,
            avgPost: withPost.length > 0 ? Math.round(withPost.reduce((a, q) => a + q.postStats.percent, 0) / withPost.length) : 0,
            improvement: withPost.length > 0 ? Math.round(withPost.reduce((a, q) => a + q.improvement, 0) / withPost.length) : 0,
          };
        };
        setCategoryStats({ A: buildCatStats(cats.A), B: buildCatStats(cats.B), C: buildCatStats(cats.C), S: buildCatStats(cats.S) });
      } catch (err) {
        console.error('Analytics fetch error:', err);
      }
      setLoading(false);
    };
    fetchAnalytics();
  }, []);
  const qs = stats.questionsStats;
  const qsCmp = qs.filter(q => q.postApplicable);
  const avgImprovement = qsCmp.length > 0 ? Math.round(qsCmp.reduce((a, q) => a + q.improvement, 0) / qsCmp.length) : 0;
  const avgPrePercent = qsCmp.length > 0 ? Math.round(qsCmp.reduce((a, q) => a + q.preStats.percent, 0) / qsCmp.length) : 0;
  const avgPostPercent = qsCmp.length > 0 ? Math.round(qsCmp.reduce((a, q) => a + q.postStats.percent, 0) / qsCmp.length) : 0;
  const funnelRate = stats.funnel.started > 0 ? Math.round((stats.funnel.postDone / stats.funnel.started) * 100) : 0;
  const dropAtPre = stats.funnel.started - stats.funnel.preDone;
  const dropAtVideo = stats.funnel.preDone - stats.funnel.postDone;
  const topPreCorrect = [...qs].sort((a, b) => b.preStats.percent - a.preStats.percent).slice(0, 5);
  const topPostCorrect = [...qsCmp].sort((a, b) => b.postStats.percent - a.postStats.percent).slice(0, 5);
  const mostImproved = [...qsCmp].sort((a, b) => b.improvement - a.improvement).slice(0, 5);
  const needsAttention = [...qsCmp].sort((a, b) => a.postStats.percent - b.postStats.percent).slice(0, 5);
  const preWrong = [...qs].sort((a, b) => a.preStats.percent - b.preStats.percent).slice(0, 5);
  const postWrong = [...qsCmp].sort((a, b) => a.postStats.percent - b.postStats.percent).slice(0, 5);

  const handleExport = async () => {
    setExporting('excel');
    try {
      await exportToExcel(stats, avgPrePercent, avgPostPercent, avgImprovement, categoryStats);

    } catch (e) {
      console.error('Export error:', e);
      alert(`فشل التصدير: ${e.message}`);
    }
    setExporting(null);
  };
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4" dir="rtl">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
          <div className="absolute inset-3 rounded-full border-4 border-t-transparent border-r-blue-400 border-b-transparent border-l-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.75s' }}></div>
        </div>
        <p className="text-cyan-400 font-bold text-sm tracking-wider animate-pulse">جاري تحليل البيانات...</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'نظرة عامة' },
    { id: 'questions', label: 'تفاصيل الأسئلة' },
    { id: 'rankings', label: 'التصنيفات والتحليل' },
  ];

  return (
    <div className="space-y-6" dir="rtl" style={{ fontFamily: 'system-ui, sans-serif' }}>

      {/* ── HEADER ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">لوحة التحليلات المتقدمة</h2>
          <p className="text-slate-400 text-sm mt-0.5">تحليل شامل لأداء الطلاب قبل وبعد الشرح</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport()}
            disabled={!!exporting || qs.length === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {exporting === 'excel' ? <Icon.Loader /> : <Icon.Table />}
            Excel
          </button>
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="flex gap-1 p-1 bg-slate-800/50 rounded-xl border border-slate-700/50">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-bold transition-all ${activeTab === t.id
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
              : 'text-slate-400 hover:text-slate-200'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* ══════════════════ TAB: OVERVIEW ══════════════════ */}
      {activeTab === 'overview' && (
        <div className="space-y-6">

          {/* KPI CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'إجمالي الطلاب', value: stats.totalStudents, suffix: '', color: '#22d3ee', icon: <Icon.Users />, sub: 'بدأوا الرحلة' },
              { label: 'معدل إتمام الرحلة', value: funnelRate, suffix: '%', color: '#a78bfa', icon: <Icon.Award />, sub: 'أتموا الاختبار النهائي' },
              { label: 'متوسط قبل الشرح', value: avgPrePercent, suffix: '%', color: '#94a3b8', icon: <Icon.Chart />, sub: 'التقييم المبدئي' },
              { label: 'متوسط بعد الشرح', value: avgPostPercent, suffix: '%', color: '#34d399', icon: <Icon.TrendingUp />, sub: `تطور +${avgImprovement}%` },
            ].map((card, i) => (
              <div key={i} className="glass-card rounded-2xl p-4 border border-slate-700/50 hover:border-slate-600/70 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-slate-400 text-xs font-bold leading-tight">{card.label}</p>
                  <div style={{ color: card.color }} className="opacity-60 group-hover:opacity-100 transition-opacity">{card.icon}</div>
                </div>
                <p className="text-2xl font-black" style={{ color: card.color }}>
                  <AnimatedNumber value={card.value} suffix={card.suffix} />
                </p>
                <p className="text-slate-500 text-[10px] mt-1">{card.sub}</p>
              </div>
            ))}
          </div>

          {/* PRE vs POST SUMMARY */}
          <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
              <Icon.Chart /> مقارنة الأداء الإجمالي: قبل الشرح vs بعد الشرح
            </h3>
            <div className="flex flex-col md:flex-row items-center gap-8">

              {/* Circles */}
              <div className="flex items-center gap-8 flex-shrink-0">
                <CircularProgress percent={avgPrePercent} size={110} strokeWidth={10} color="#64748b" label="قبل الشرح" sublabel={`متوسط ${avgPrePercent}%`} />
                <div className="flex flex-col items-center gap-1">
                  <div className={`text-xl font-black ${avgImprovement > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {avgImprovement > 0 ? '▲' : '▼'} {Math.abs(avgImprovement)}%
                  </div>
                  <p className="text-[10px] text-slate-500">تطور</p>
                </div>
                <CircularProgress percent={avgPostPercent} size={110} strokeWidth={10} color="#22d3ee" label="بعد الشرح" sublabel={`متوسط ${avgPostPercent}%`} />
              </div>

              {/* Stats Grid */}
              <div className="flex-1 w-full grid grid-cols-2 gap-3">
                {[
                  { label: 'إجمالي إجابات صحيحة (قبل)', value: qsCmp.reduce((a, q) => a + q.preStats.correct, 0), color: 'text-slate-300' },
                  { label: 'إجمالي إجابات صحيحة (بعد)', value: qsCmp.reduce((a, q) => a + q.postStats.correct, 0), color: 'text-cyan-300' },
                  { label: 'أسئلة تحسّنت', value: qsCmp.filter(q => q.improvement > 0).length, color: 'text-emerald-400' },
                  { label: 'أسئلة تراجعت', value: qsCmp.filter(q => q.improvement < 0).length, color: 'text-red-400' },
                  { label: 'أسئلة بلا تغيير', value: qsCmp.filter(q => q.improvement === 0).length, color: 'text-slate-400' },
                  { label: 'أسئلة المقارنة (بدون A)', value: qsCmp.length, color: 'text-white' },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/30">
                    <p className="text-slate-500 text-[10px] mb-1">{item.label}</p>
                    <p className={`text-lg font-black ${item.color}`}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overall bar comparison */}
            <div className="mt-6 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-bold">متوسط الإجابات الصحيحة — قبل الشرح</span>
                  <span className="text-slate-300 font-bold">{avgPrePercent}%</span>
                </div>
                <ProgressBar percent={avgPrePercent} color="bg-slate-500" height="h-3" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-cyan-400 font-bold">متوسط الإجابات الصحيحة — بعد الشرح</span>
                  <span className="text-cyan-300 font-bold">{avgPostPercent}%</span>
                </div>
                <ProgressBar percent={avgPostPercent} color="bg-gradient-to-l from-cyan-400 to-blue-500" height="h-3" glow />
              </div>
            </div>
          </div>

          {/* FUNNEL */}
          <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
              <Icon.Filter /> مسار الطلاب ومعدلات التسرب
            </h3>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative">

              {[
                { count: stats.funnel.started, label: 'فتحوا النظام', sub: '100%', color: 'border-cyan-500', shadow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]', glyph: '🚀' },
                { count: stats.funnel.preDone, label: 'أنهوا التقييم المبدئي', sub: `${stats.funnel.started > 0 ? Math.round((stats.funnel.preDone / stats.funnel.started) * 100) : 0}%`, color: 'border-blue-500', shadow: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]', glyph: '📝' },
                { count: stats.funnel.postDone, label: 'أتموا الرحلة بنجاح', sub: `${funnelRate}%`, color: 'border-emerald-500', shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]', glyph: '🏆' },
              ].map((stage, i, arr) => (
                <React.Fragment key={i}>
                  <div className="flex-1 flex flex-col items-center gap-2 z-10">
                    <div className="text-2xl mb-1">{stage.glyph}</div>
                    <div className={`w-20 h-20 rounded-2xl bg-slate-800/80 border-2 ${stage.color} flex items-center justify-center text-2xl font-black text-white ${stage.shadow}`}>
                      {stage.count}
                    </div>
                    <p className="text-xs font-bold text-slate-300 text-center">{stage.label}</p>
                    <p className="text-xs font-black text-emerald-400">{stage.sub}</p>
                  </div>

                  {i < arr.length - 1 && (
                    <div className="hidden md:flex flex-1 flex-col items-center gap-1 relative">
                      <div className="w-full h-px bg-slate-700"></div>
                      {(i === 0 ? dropAtPre : dropAtVideo) > 0 && (
                        <div className="absolute -top-8 flex flex-col items-center">
                          <span className="bg-red-500/15 border border-red-500/25 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                            ↳ تسرب {i === 0 ? dropAtPre : dropAtVideo} طالب
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Funnel bars */}
            <div className="mt-6 space-y-2">
              {[
                { label: 'فتحوا النظام', count: stats.funnel.started, pct: 100, color: 'bg-cyan-500' },
                { label: 'التقييم المبدئي', count: stats.funnel.preDone, pct: stats.funnel.started > 0 ? Math.round((stats.funnel.preDone / stats.funnel.started) * 100) : 0, color: 'bg-blue-500' },
                { label: 'التقييم النهائي', count: stats.funnel.postDone, pct: funnelRate, color: 'bg-emerald-500' },
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-3">
                  <p className="text-xs text-slate-400 w-28 flex-shrink-0">{row.label}</p>
                  <div className="flex-1 bg-slate-800/60 h-5 rounded-full overflow-hidden">
                    <div className={`h-full ${row.color} rounded-full flex items-center justify-end pr-2 transition-all duration-1000`} style={{ width: `${row.pct}%` }}>
                      <span className="text-[9px] font-black text-white">{row.count}</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 w-10 flex-shrink-0">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Performance */}
          <div className="glass-card rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-base font-bold text-white mb-5 flex items-center gap-2">
              <Icon.Chart /> الأداء حسب الفئة
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['A', 'B', 'C', 'S'].map(cat => {
                const s = categoryStats[cat];
                if (!s || !s.hasPost) return null;
                return (
                  <div key={cat} className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/30">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white font-black text-lg">فئة {cat}</span>
                      <span className="text-slate-500 text-xs">{s.count} سؤال</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-400">قبل الشرح</span>
                          <span className="text-slate-300 font-bold">{s.avgPre}%</span>
                        </div>
                        <ProgressBar percent={s.avgPre} color="bg-slate-500" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-cyan-400">بعد الشرح</span>
                          <span className="text-cyan-300 font-bold">{s.avgPost}%</span>
                        </div>
                        <ProgressBar percent={s.avgPost} color="bg-gradient-to-l from-cyan-400 to-blue-500" glow />
                      </div>
                      <div className={`text-center py-2 rounded-xl font-black text-sm ${s.improvement > 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : s.improvement < 0 ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                          : 'bg-slate-700/50 text-slate-400'
                        }`}>
                        {s.improvement > 0 ? '▲' : s.improvement < 0 ? '▼' : '—'} {Math.abs(s.improvement)}% تطور
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}
      {/* ══════════════════ TAB: QUESTIONS ══════════════════ */}
      {activeTab === 'questions' && (
        <div className="space-y-4">
          {qs.length === 0 ? (
            <div className="text-center p-12 glass-card rounded-2xl border border-slate-700/50 text-slate-400">
              لا توجد بيانات أسئلة بعد.
            </div>
          ) : (
            qs.map((q, index) => (
              <div key={q.id} className="glass-card p-5 rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-all">

                {/* Header */}
                <div className="flex justify-between items-start gap-4 mb-5 pb-4 border-b border-slate-800">
                  <div className="flex-1">
                    <span className="text-xs font-bold text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded-md mb-2 inline-block">سؤال {index + 1}</span>
                    <h4 className="text-white font-semibold text-sm leading-relaxed">{q.question?.ar || q.question}</h4>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl text-sm font-black flex-shrink-0 ${q.improvement > 0 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                    : q.improvement < 0 ? 'bg-red-500/15 text-red-400 border border-red-500/25'
                      : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
                    }`}>
                    {q.improvement > 0 ? '▲' : q.improvement < 0 ? '▼' : '—'} {Math.abs(q.improvement)}%
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-slate-800/60 rounded-xl p-3 text-center border border-slate-700/30">
                    <p className="text-[10px] text-slate-500 mb-1">صح قبل الشرح</p>
                    <p className="text-lg font-black text-slate-300">{q.preStats.percent}%</p>
                    <p className="text-[10px] text-slate-500">{q.preStats.correct}/{q.preStats.total}</p>
                  </div>
                  <div className="bg-slate-800/60 rounded-xl p-3 text-center border border-slate-700/30 flex flex-col items-center justify-center">
                    <div className={`text-lg font-black ${q.improvement > 0 ? 'text-emerald-400' : q.improvement < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                      {q.improvement > 0 ? '+' : ''}{q.improvement}%
                    </div>
                    <p className="text-[10px] text-slate-500">تطور</p>
                  </div>
                  <div className="bg-cyan-500/5 rounded-xl p-3 text-center border border-cyan-500/15">
                    <p className="text-[10px] text-cyan-500/70 mb-1">صح بعد الشرح</p>
                    <p className="text-lg font-black text-cyan-300">{q.postStats.percent}%</p>
                    <p className="text-[10px] text-slate-500">{q.postStats.correct}/{q.postStats.total}</p>
                  </div>
                </div>

                {/* Bars */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1.5">
                      <span className="text-slate-400 font-bold">قبل الشرح</span>
                      <span className="text-slate-400">{q.preStats.percent}% — {q.preStats.correct} من {q.preStats.total}</span>
                    </div>
                    <ProgressBar percent={q.preStats.percent} color="bg-slate-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1.5">
                      <span className="text-cyan-400 font-bold">بعد الشرح</span>
                      <span className="text-cyan-400">{q.postStats.percent}% — {q.postStats.correct} من {q.postStats.total}</span>
                    </div>
                    <ProgressBar percent={q.postStats.percent} color="bg-gradient-to-l from-cyan-400 to-blue-500" glow />
                  </div>
                </div>

                {/* Wrong analysis */}
                <div className="mt-4 flex gap-3">
                  <div className="flex-1 flex items-center gap-2 bg-red-500/5 border border-red-500/15 rounded-xl px-3 py-2">
                    <span className="w-4 h-4 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0"><Icon.X /></span>
                    <p className="text-[11px] text-red-400">{q.preStats.total - q.preStats.correct} أخطأوا قبل الشرح</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/15 rounded-xl px-3 py-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0"><Icon.Check /></span>
                    <p className="text-[11px] text-emerald-400">{q.postStats.correct} أصابوا بعد الشرح</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ══════════════════ TAB: RANKINGS ══════════════════ */}
      {activeTab === 'rankings' && (
        <div className="space-y-6">

          {/* Category Comparison */}
          <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Icon.Chart /> مقارنة الفئات A / B / C
            </h4>
            <div className="space-y-4">
              {['A', 'B', 'C', 'S'].map(cat => {
                const s = categoryStats[cat];
                if (!s || !s.hasPost) return null;
                return (
                  <div key={cat} className="flex items-center gap-4">
                    <span className="w-14 text-center py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-black text-sm flex-shrink-0">
                      فئة {cat}
                    </span>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500 w-16 flex-shrink-0">قبل</span>
                        <ProgressBar percent={s.avgPre} color="bg-slate-500" height="h-2" />
                        <span className="text-xs text-slate-300 font-bold w-10 flex-shrink-0">{s.avgPre}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-cyan-500 w-16 flex-shrink-0">بعد</span>
                        <ProgressBar percent={s.avgPost} color="bg-gradient-to-l from-cyan-400 to-blue-500" height="h-2" />
                        <span className="text-xs text-cyan-300 font-bold w-10 flex-shrink-0">{s.avgPost}%</span>
                      </div>
                    </div>
                    <span className={`text-sm font-black flex-shrink-0 ${s.improvement > 0 ? 'text-emerald-400' : s.improvement < 0 ? 'text-red-400' : 'text-slate-400'
                      }`}>
                      {s.improvement > 0 ? '+' : ''}{s.improvement}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* GRID: Top Correct + Top Wrong */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Highest Correct PRE */}
            <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-500/20 border border-slate-500/30 flex items-center justify-center"><Icon.Check /></span>
                <span>أعلى إجابات صحيحة — قبل الشرح</span>
              </h4>
              <div className="space-y-3">
                {topPreCorrect.map((q, i) => (
                  <div key={q.id} className="flex items-center gap-3">
                    <RankBadge rank={i + 1} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 truncate mb-1">{q.question?.ar || q.question}</p>
                      <ProgressBar percent={q.preStats.percent} color="bg-slate-500" height="h-1.5" />
                    </div>
                    <span className="text-sm font-black text-slate-300 flex-shrink-0">{q.preStats.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highest Correct POST */}
            <div className="glass-card rounded-2xl p-5 border border-cyan-500/20">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400"><Icon.Check /></span>
                <span>أعلى إجابات صحيحة — بعد الشرح</span>
              </h4>
              <div className="space-y-3">
                {topPostCorrect.map((q, i) => (
                  <div key={q.id} className="flex items-center gap-3">
                    <RankBadge rank={i + 1} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 truncate mb-1">{q.question?.ar || q.question}</p>
                      <ProgressBar percent={q.postStats.percent} color="bg-gradient-to-l from-cyan-400 to-blue-500" height="h-1.5" />
                    </div>
                    <span className="text-sm font-black text-cyan-300 flex-shrink-0">{q.postStats.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Wrong PRE */}
            <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400"><Icon.X /></span>
                <span>أكثر إجابات خاطئة — قبل الشرح</span>
              </h4>
              <div className="space-y-3">
                {preWrong.map((q, i) => (
                  <div key={q.id} className="flex items-center gap-3">
                    <RankBadge rank={i + 1} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 truncate mb-1">{q.question?.ar || q.question}</p>
                      <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500/60 rounded-full" style={{ width: `${100 - q.preStats.percent}%` }} />
                      </div>
                    </div>
                    <span className="text-sm font-black text-red-400 flex-shrink-0">{100 - q.preStats.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Wrong POST */}
            <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400"><Icon.AlertTriangle /></span>
                <span>أسئلة تحتاج مراجعة — بعد الشرح</span>
              </h4>
              <div className="space-y-3">
                {postWrong.map((q, i) => (
                  <div key={q.id} className="flex items-center gap-3">
                    <RankBadge rank={i + 1} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 truncate mb-1">{q.question?.ar || q.question}</p>
                      <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500/60 rounded-full" style={{ width: `${100 - q.postStats.percent}%` }} />
                      </div>
                    </div>
                    <span className="text-sm font-black text-orange-400 flex-shrink-0">{100 - q.postStats.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MOST IMPROVED */}
          <div className="glass-card rounded-2xl p-5 border border-emerald-500/20">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400"><Icon.TrendingUp /></span>
              <span>أكثر الأسئلة تحسناً بعد الشرح (أكبر قفزة)</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {mostImproved.map((q, i) => (
                <div key={q.id} className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-3 flex flex-col items-center text-center gap-1">
                  <RankBadge rank={i + 1} />
                  <p className="text-[10px] text-slate-400 leading-tight mt-1 line-clamp-2">{q.question?.ar || q.question}</p>
                  <div className="flex items-center gap-1 mt-auto">
                    <span className="text-[10px] text-slate-500">{q.preStats.percent}%</span>
                    <span className="text-slate-600">→</span>
                    <span className="text-[10px] text-cyan-300">{q.postStats.percent}%</span>
                  </div>
                  <span className="text-base font-black text-emerald-400">+{q.improvement}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* COMPREHENSIVE SUMMARY TABLE */}
          <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
            <h4 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
              <Icon.Chart /> ملخص شامل — جميع الأسئلة
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse" style={{ direction: 'rtl' }}>
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-right text-slate-400 font-bold pb-2 pr-2">#</th>
                    <th className="text-right text-slate-400 font-bold pb-2 px-2">السؤال</th>
                    <th className="text-center text-slate-400 font-bold pb-2 px-2">قبل %</th>
                    <th className="text-center text-slate-400 font-bold pb-2 px-2">بعد %</th>
                    <th className="text-center text-slate-400 font-bold pb-2 px-2">التطور</th>
                    <th className="text-center text-slate-400 font-bold pb-2 px-2">خطأ قبل</th>
                    <th className="text-center text-slate-400 font-bold pb-2 px-2">خطأ بعد</th>
                  </tr>
                </thead>
                <tbody>
                  {qs.map((q, i) => (
                    <tr key={q.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                      <td className="py-2.5 pr-2 text-slate-500">{i + 1}</td>
                      <td className="py-2.5 px-2 text-slate-300 max-w-[180px]">
                        <span className="line-clamp-2 leading-tight">{q.question?.ar || q.question}</span>
                      </td>
                      <td className="py-2.5 px-2 text-center text-slate-300 font-bold">{q.preStats.percent}%</td>
                      <td className="py-2.5 px-2 text-center text-cyan-300 font-bold">{q.postStats.percent}%</td>
                      <td className={`py-2.5 px-2 text-center font-black ${q.improvement > 0 ? 'text-emerald-400' : q.improvement < 0 ? 'text-red-400' : 'text-slate-400'}`}>
                        {q.improvement > 0 ? '+' : ''}{q.improvement}%
                      </td>
                      <td className="py-2.5 px-2 text-center text-red-400">
                        {q.preStats.total - q.preStats.correct}
                        <span className="text-slate-600 text-[10px]"> / {q.preStats.total}</span>
                      </td>
                      <td className="py-2.5 px-2 text-center text-orange-400">
                        {q.postStats.total - q.postStats.correct}
                        <span className="text-slate-600 text-[10px]"> / {q.postStats.total}</span>
                      </td>
                    </tr>
                  ))}
                  {/* Totals row */}
                  <tr className="border-t-2 border-slate-600 bg-slate-800/40">
                    <td className="py-2.5 pr-2 text-slate-400 font-bold" colSpan={2}>المجموع / المتوسط</td>
                    <td className="py-2.5 px-2 text-center text-slate-300 font-black">{avgPrePercent}%</td>
                    <td className="py-2.5 px-2 text-center text-cyan-300 font-black">{avgPostPercent}%</td>
                    <td className={`py-2.5 px-2 text-center font-black ${avgImprovement > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {avgImprovement > 0 ? '+' : ''}{avgImprovement}%
                    </td>
                    <td className="py-2.5 px-2 text-center text-red-400 font-bold">
                      {qs.reduce((a, q) => a + (q.preStats.total - q.preStats.correct), 0)}
                    </td>
                    <td className="py-2.5 px-2 text-center text-orange-400 font-bold">
                      {qs.reduce((a, q) => a + (q.postStats.total - q.postStats.correct), 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}