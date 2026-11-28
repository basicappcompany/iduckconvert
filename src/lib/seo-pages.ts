/**
 * Hand-written English titles and descriptions for converter pages that already get search impressions
 * (Search Console, Nov 2026) but whose generic "X: free, in your browser" title gave no reason to click.
 * Each names the exact thing people type into Google. Pages without an entry keep the generated text, and audio and
 * video pages with their own text in `media-pages.ts` are not affected.
 */
export interface SeoOverride {
  /** The full <title>, at most 66 characters, ending with the brand. */
  title: string;
  /** 100 to 160 characters. */
  description: string;
}

export const SEO_OVERRIDES: Record<string, SeoOverride> = {
  'date-format-converter': {
    title: 'Date format converter: DD/MM/YYYY, MM/DD/YYYY, ISO | iDuckConvert',
    description: 'Pick a date and see it as DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD, ISO 8601 and in words. Copy the format you need. Free, in your browser.',
  },
  'time-unit-converter': {
    title: 'Time converter: seconds, minutes, hours, days | iDuckConvert',
    description: 'Convert seconds, minutes, hours, days, weeks, months and years with the exact factor. Free, no sign-up, and it runs in your browser.',
  },
  'area-converter': {
    title: 'Area converter: acres, sq ft, sq m, hectares | iDuckConvert',
    description: 'Convert acres, square feet, square metres, hectares and more. 1 acre = 43,560 sq ft exactly. Free, no sign-up, runs in your browser.',
  },
  'data-size-converter': {
    title: 'Data size converter: KB, MB, GB, TB (1000 vs 1024) | iDuckConvert',
    description: 'Convert bytes, KB, MB, GB and TB, and see why 1 GB is 1,000 MB on a phone plan but 1,024 MiB in some systems. Free, in your browser.',
  },
  'pressure-converter': {
    title: 'Pressure converter: psi, bar, kPa, tyre pressure | iDuckConvert',
    description: 'Convert psi to bar, kPa and atmospheres, with a table of common tyre pressures. Free, no sign-up, and nothing leaves your browser.',
  },
  'video-to-gif': {
    title: 'Video to GIF: turn any clip into a GIF, free | iDuckConvert',
    description: 'Make an animated GIF from an MP4, MOV or WebM clip. Choose the start, length, width and frame rate. No upload, no watermark, no sign-up.',
  },
  'gif-to-mp4': {
    title: 'GIF to MP4: smaller than the GIF, free | iDuckConvert',
    description: 'Turn an animated GIF into an MP4 video that is usually much smaller and plays everywhere. No upload, no watermark, no sign-up.',
  },
  'trim-video': {
    title: 'Trim video free: cut the start and end, no upload | iDuckConvert',
    description: 'Trim a video online for free: type a start and end time and save the cut clip as MP4. No watermark, no sign-up, and the file never leaves your device.',
  },
  'excel-to-csv': {
    title: 'Convert Excel to CSV online: .xlsx and .xls, free | iDuckConvert',
    description: 'Convert an Excel file to CSV in your browser. Each sheet becomes its own CSV file. No upload, no sign-up, no watermark.',
  },
  'roman-numeral-converter': {
    title: 'Roman numeral converter: 1 to 3999, both ways | iDuckConvert',
    description: 'Turn a number into Roman numerals, or MCMXCIV back into a number. Free, instant, and it runs in your browser.',
  },
};
