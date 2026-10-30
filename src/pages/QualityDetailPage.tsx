import React from 'react';
import { ServiceDetailPage, ServiceDetailPageProps } from './ServiceDetailPage';

export type QualityDetailPageProps = Omit<ServiceDetailPageProps, 'serviceId'>;

export const QualityDetailPage: React.FC<QualityDetailPageProps> = (props) => {
  return <ServiceDetailPage serviceId="quality-development" {...props} />;
};
