import * as Yup from 'yup';

export const ValidationSchema = t => {
  return Yup.object().shape({
    password: Yup.string()
      .label('Password')
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[\W_])[a-zA-Z\d\W_]{8,}$/,
        t('common:combinationForPassword'),
      )
      .required(t('common:pleaseEnterDigitsRange'))
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
    confirmPassword: Yup.string()
      .label('ConfirmPassword')
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[\W_])[a-zA-Z\d\W_]{8,}$/,
        t('common:combinationForPassword'),
      )
      .oneOf([Yup.ref('password'), null], t('common:passwordMustMatch'))
      .required(t('common:passwordDoNotMatch'))
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
  });
};
