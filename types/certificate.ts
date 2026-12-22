export interface CertificateModule {
  session: number;
  hours: string;
  topics: string[];
}

export interface Certificate {
  id: string;
  title: string;
  credentialType: string;
  programType: string;
  issuer: string;
  issuerLegal: string;
  accreditation: string;
  recipient: string;
  certificateId: string;
  issuedDate: string;
  validity: string;
  instructor: string;
  performance: string;
  totalHours: string;
  summary: string;
  skills: string[];
  modules: CertificateModule[];
  pdfUrl: string;
  downloadFilename: string;
  previewImage: string;
}
