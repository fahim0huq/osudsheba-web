// Real OsudSheba screens, captured from the app with demo medicines (no real patient's data).
// Files: public/screens/<name>_<lang>.png, 1080 × 2400 (a Pixel 7a).
export type ScreenLang = 'bn' | 'en';

export type ScreenName = 'home' | 'alarm' | 'add' | 'medicines' | 'report' | 'mealtimes';

export const SCREEN_SIZE = { width: 1080, height: 2400 };

export const screenSrc = (name: ScreenName, lang: ScreenLang) => `/screens/${name}_${lang}.png`;

export const SCREEN_ALT: Record<ScreenName, string> = {
  home: 'OsudSheba home screen: today’s progress and the next dose with Taken and Skip buttons',
  alarm: 'Full-screen medicine alarm listing the medicines for the morning, after meal',
  add: 'Add medicine screen with medicine type and meal-time choices',
  medicines: 'My medicines list with search and an Add medicine button',
  report: 'Adherence report with weekly progress and dose counts',
  mealtimes: 'Meal times screen to change the morning, noon and night reminder times',
};
