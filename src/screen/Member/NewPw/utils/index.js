import * as Yup from 'yup';

export const ValidationSchema = t => {
  return Yup.object().shape({
    email: Yup.string().label('Email').required(t('common:emailMismatch')),
    phoneNumber: Yup.string()
      .label('PhoneNumber')
      .matches(/^[0-9]{3}-[0-9]{4}-[0-9]{4}$/, t('common:phoneFormatMustBe'))
      .transform((value, originalValue) => {
        if (originalValue) {
          return originalValue
            .replace(/\D/g, '')
            .replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3');
        }
        return value;
      })
      .required(t('common:pleaseEnterYourMobileNumber')),
    verificationCode: Yup.string()
      .label('VerificationCode')
      .required(t('common:authenticationNumberNotMatched')),
  });
};
