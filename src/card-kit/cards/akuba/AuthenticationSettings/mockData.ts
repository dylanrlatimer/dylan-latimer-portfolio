import type { CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';

export function getSettingsCopy(t: CardKitTranslator) {
  const raw = t.raw('mockData.SETTINGS_COPY') as {
    pageTitle: string;
    pageDescription: string;
    profile: {
      title: string;
      description: string;
      email: string;
      readOnly: string;
      emailHint: string;
      displayName: string;
      displayNamePlaceholder: string;
      saveChanges: string;
    };
    avatar: {
      title: string;
      description: string;
      fileRequirements: string;
      providerNote: string;
      uploadPhoto: string;
      remove: string;
    };
    password: {
      title: string;
      description: string;
      changePassword: string;
    };
    session: {
      title: string;
      description: string;
      signOut: string;
    };
  };

  return {
    ...raw,
    avatar: {
      ...raw.avatar,
      gradient: 'linear-gradient(160deg, #fce7f3 0%, #f472b6 45%, #9d174d 100%)',
    },
  };
}
