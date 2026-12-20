import conversation from '../assets/photos/conversation.jpg';
import flags from '../assets/photos/flags.jpg';
import palms from '../assets/photos/palms.jpg';
import travel from '../assets/photos/travel.jpg';
import type { CourseSlug } from '../data/site';
import type { IconName } from '../components/Icon.astro';

export const courseMedia: Record<CourseSlug, { photo: typeof conversation; icon: IconName }> = {
  espanol: { photo: conversation, icon: 'speech' },
  english: { photo: palms, icon: 'book' },
  'spanish-for-travel': { photo: travel, icon: 'plane' },
  dele: { photo: flags, icon: 'exam' },
};
