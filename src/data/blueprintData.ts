import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Koding dan Kecerdasan Artifisial
 * Materi Pokok: Bab 2 Penggunaan Teknologi Digital
 *
 * Keterangan Tujuan Pembelajaran (TP):
 * - TP 1: Murid menjelaskan pemanfaatan teknologi digital secara produktif. (No. 1–8)
 * - TP 2: Murid memahami manfaat dan dampak penggunaan internet. (No. 9–16)
 * - TP 3: Murid menganalisis jenis data pribadi dan ancaman keamanan data. (No. 17–22)
 * - TP 4: Murid mengidentifikasi konten digital berupa gambar dan teks. (No. 23–28)
 * - TP 5: Murid melakukan pembuatan konten digital secara kreatif. (No. 29–36)
 * - TP 6: Murid menerapkan diseminasi konten digital dengan bernalar kritis. (No. 37–40)
 *
 * Distribusi:
 * - 40 Soal Pilihan Ganda (PG), Bobot 1 Poin per Soal (Skor Maksimal: 40 Poin, Bobot 2,5 skala 100)
 * - Tingkat Kesulitan: 21 Mudah (53%), 19 Sedang (48%)
 * - Level Kognitif: L1 (C1–C2) = 26 soal, L2 (C3) = 8 soal, L3 (C4) = 6 soal
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

const ELEMEN_TP1 = 'TP 1: Teknologi Digital Produktif';
const ELEMEN_TP2 = 'TP 2: Manfaat & Dampak Internet';
const ELEMEN_TP3 = 'TP 3: Data Pribadi & Keamanan Data';
const ELEMEN_TP4 = 'TP 4: Konten Digital (Gambar & Teks)';
const ELEMEN_TP5 = 'TP 5: Pembuatan Konten Digital Kreatif';
const ELEMEN_TP6 = 'TP 6: Diseminasi Konten Digital Kritis';

const TP1_DESC = 'Murid menjelaskan pemanfaatan teknologi digital secara produktif.';
const TP2_DESC = 'Murid memahami manfaat dan dampak penggunaan internet.';
const TP3_DESC = 'Murid menganalisis jenis data pribadi dan ancaman keamanan data.';
const TP4_DESC = 'Murid mengidentifikasi konten digital berupa gambar dan teks.';
const TP5_DESC = 'Murid melakukan pembuatan konten digital secara kreatif.';
const TP6_DESC = 'Murid menerapkan diseminasi konten digital dengan bernalar kritis.';

export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menentukan contoh penggunaan teknologi digital secara produktif.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menjelaskan pengertian teknologi digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menentukan perangkat digital yang tepat untuk mengetik tugas.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menentukan aplikasi yang tepat untuk membuat presentasi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menerapkan teknologi digital untuk mengatur kegiatan belajar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menjelaskan manfaat teknologi digital dalam kegiatan ekonomi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Menyebutkan manfaat aplikasi kamus digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: ELEMEN_TP1,
    tujuanPembelajaran: TP1_DESC,
    indikatorSoal: 'Mengelompokkan kegiatan penggunaan gawai yang produktif.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  9: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menjelaskan pengertian internet.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menyebutkan manfaat internet bagi kehidupan sehari-hari.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menyebutkan dampak negatif penggunaan internet berlebihan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menentukan tindakan aman saat menemukan konten tidak pantas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menentukan tindakan aman saat dihubungi orang tak dikenal di internet.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Mengidentifikasi cara menggunakan internet secara aman bagi anak.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menganalisis dampak penggunaan gawai berlebihan pada kesehatan dan belajar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  16: {
    elemen: ELEMEN_TP2,
    tujuanPembelajaran: TP2_DESC,
    indikatorSoal: 'Menentukan cara aman mengunduh aplikasi baru.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menentukan contoh data pribadi yang tidak boleh disebarkan sembarangan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menjelaskan cara menjaga kerahasiaan kata sandi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menganalisis contoh pesan penipuan pencurian data (phishing).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menjelaskan alasan tidak mengunggah dokumen berisi data pribadi ke media sosial.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menganalisis tanda akun media sosial yang diretas.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: ELEMEN_TP3,
    tujuanPembelajaran: TP3_DESC,
    indikatorSoal: 'Menentukan cara melindungi perangkat dari ancaman keamanan data.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Menjelaskan pengertian konten digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Menentukan contoh konten digital berupa teks.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Menentukan contoh konten digital berupa gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Mengidentifikasi format file gambar (.jpg atau .png).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Mengidentifikasi infografis sebagai gabungan konten gambar, teks singkat, dan data.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: ELEMEN_TP4,
    tujuanPembelajaran: TP4_DESC,
    indikatorSoal: 'Menentukan aplikasi yang tepat untuk membuat konten desain poster.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  29: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menentukan langkah awal sebelum membuat konten digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  30: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Mengurutkan langkah membuat poster digital dengan benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  31: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menentukan cara agar tulisan pada poster digital mudah dibaca.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  32: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menerapkan sikap menghargai karya orang lain saat membuat konten digital.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  33: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menjelaskan ciri konten digital yang kreatif.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  34: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menentukan tujuan pembuatan konten digital ajakan menjaga kebersihan sekolah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  35: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Menjelaskan pentingnya memeriksa ulang konten digital sebelum disimpan atau dibagikan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  36: {
    elemen: ELEMEN_TP5,
    tujuanPembelajaran: TP5_DESC,
    indikatorSoal: 'Mengidentifikasi isi yang tidak boleh ada dalam konten digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  37: {
    elemen: ELEMEN_TP6,
    tujuanPembelajaran: TP6_DESC,
    indikatorSoal: 'Menyebutkan media yang dapat digunakan untuk menyebarkan konten digital.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  38: {
    elemen: ELEMEN_TP6,
    tujuanPembelajaran: TP6_DESC,
    indikatorSoal: 'Menerapkan sikap kritis memeriksa kebenaran dan sumber sebelum membagikan informasi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  39: {
    elemen: ELEMEN_TP6,
    tujuanPembelajaran: TP6_DESC,
    indikatorSoal: 'Menjelaskan pengertian hoaks.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  40: {
    elemen: ELEMEN_TP6,
    tujuanPembelajaran: TP6_DESC,
    indikatorSoal: 'Menganalisis sikap kritis terhadap pesan berantai yang tidak masuk akal.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif (selaras dengan C1–C4 pada Kisi-Kisi Koding & KA)
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (C1–C2 Pemahaman)';
    case 'L2':
      return 'L2 (C3 Penerapan)';
    case 'L3':
      return 'L3 (C4 Penalaran)';
    default:
      return 'L1 (C1–C2 Pemahaman)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen = q.elemen || (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif || (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Murid mampu memahami dan menerapkan materi ${q.topic} pada pembelajaran Koding dan Kecerdasan Artifisial Kelas VI.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan soal tentang ${q.topic}, peserta didik dapat memilih jawaban yang tepat.`);

  const defaultPgkWeight =
    Array.isArray(q.correctAnswer) && q.correctAnswer.length > 0 ? q.correctAnswer.length : 3;
  const bobotSkor = q.bobot ?? (def ? def.bobotSkor : q.type === 'pgk' ? defaultPgkWeight : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('hoaks') || t.includes('diseminasi') || t.includes('verifikasi') || t.includes('pesan berantai')) {
    return ELEMEN_TP6;
  }
  if (
    t.includes('langkah') ||
    t.includes('poster') ||
    t.includes('hak cipta') ||
    t.includes('kreatif') ||
    t.includes('pemeriksaan') ||
    t.includes('etika isi')
  ) {
    return ELEMEN_TP5;
  }
  if (t.includes('konten') || t.includes('format file') || t.includes('infografis') || t.includes('desain grafis')) {
    return ELEMEN_TP4;
  }
  if (
    t.includes('data pribadi') ||
    t.includes('kata sandi') ||
    t.includes('phishing') ||
    t.includes('diretas') ||
    t.includes('perlindungan')
  ) {
    return ELEMEN_TP3;
  }
  if (t.includes('internet') || t.includes('gawai') || t.includes('mengunduh') || t.includes('daring')) {
    return ELEMEN_TP2;
  }
  return ELEMEN_TP1;
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (C1–C2 Pemahaman)',
      desc: 'Mengingat dan memahami konsep teknologi digital, internet, data pribadi, dan konten digital',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (C3 Penerapan)',
      desc: 'Menerapkan penggunaan teknologi produktif, keamanan internet, dan etika pembuatan konten',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (C4 Penalaran)',
      desc: 'Menganalisis dampak gawai, ancaman phishing/peretasan, urutan desain, dan hoaks berantai',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const pgkSample = questions.find((q) => q.type === 'pgk');
  const pgkBobot =
    pgkSample?.bobot ??
    (Array.isArray(pgkSample?.correctAnswer) && pgkSample.correctAnswer.length > 0
      ? pgkSample.correctAnswer.length
      : 3);

  const hasMultipleTypes = typeCountMap.pgk > 0 || typeCountMap.pgk_kategori > 0;
  const typeDistribution = [
    {
      type: 'pg',
      label: hasMultipleTypes ? 'Romawi I • Pilihan Ganda (1 Poin)' : 'Pilihan Ganda (1 Poin / Bobot 2,5)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    ...(typeCountMap.pgk > 0
      ? [
          {
            type: 'pgk',
            label: `Romawi II • PG Kompleks (${pgkBobot} Poin)`,
            count: typeCountMap.pgk,
            percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk_kategori > 0
      ? [
          {
            type: 'pgk_kategori',
            label: 'Benar / Salah (PGK Kategori)',
            count: typeCountMap.pgk_kategori,
            percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
          },
        ]
      : []),
  ];

  const maxTotalScore = blueprints.reduce((sum, bp) => sum + (bp.bobotSkor || 1), 0);

  return {
    total,
    maxTotalScore,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
