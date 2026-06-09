export interface SocialLink {
  name: string;
  url: string;
  icon: React.ElementType;
  username: string;
  color: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}