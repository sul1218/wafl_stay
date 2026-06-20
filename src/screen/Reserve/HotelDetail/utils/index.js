import * as Yup from 'yup';

export const ValidationSchema = t => {
  return Yup.object().shape({
    resv_email: Yup.string()
      .label('Resv_Email')
      .required(t('common:enterValidEmailAddress')),
    resv_no: Yup.string()
      .label('Resv_No')
      .required(t('common:enterReservationNumber'))
  });
};
