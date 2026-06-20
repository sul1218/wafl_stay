import * as Yup from 'yup';

export const ValidationSchemaForSignUp = t => {
  return Yup.object().shape({
    user_id: Yup.string().label('User_Id').required(t('common:enterEmail')),
    user_mobile: Yup.string()
      .label('User_Mobile')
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
    join_ty_cd: Yup.string()
      .label('Join_Ty_Cd')
      .required(t('common:authenticationNumberNotMatched')),
    first_name: Yup.string()
      .label('First_Name')
      .required(t('common:pleaseEnterLeastOneDigitForFirst'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
    last_name: Yup.string()
      .label('Last_Name')
      .required(t('common:pleaseEnterLeastOneDigitForLast'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
    user_pwd: Yup.string()
      .label('User_Pwd')
      .required(t('common:enterCombinationDigitsRange'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
    confirmPassword: Yup.string()
      .label('ConfirmPassword')
      .oneOf([Yup.ref('user_pwd'), null], t('common:passwordMustMatch'))
      .required(t('common:passwordDoNotMatch'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
    native_name: Yup.string()
      .label('Native_name')
      .required(t('common:pleaseEnterLeastOneDigitForNative'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
  });
};

export const ValidationSchemaForSignUpSNS = t => {
  return Yup.object().shape({
    user_id: Yup.string().label('User_Id').required(t('common:enterEmail')),
    user_mobile: Yup.string()
      .label('User_Mobile')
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
    join_ty_cd: Yup.string()
      .label('Join_Ty_Cd')
      .required(t('common:authenticationNumberNotMatched')),
    first_name: Yup.string()
      .label('First_Name')
      .required(t('common:pleaseEnterLeastOneDigitForFirst'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
    last_name: Yup.string()
      .label('Last_Name')
      .required(t('common:pleaseEnterLeastOneDigitForLast'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
    user_pwd: Yup.string()
      .label('User_Pwd')
      .required(t('common:enterCombinationDigitsRange'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(50, t('common:passwordMaxLength')),
    confirmPassword: Yup.string()
      .label('ConfirmPassword')
      .oneOf([Yup.ref('user_pwd'), null], t('common:passwordMustMatch'))
      .required(t('common:passwordDoNotMatch'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(50, t('common:passwordMaxLength')),
    native_name: Yup.string()
      .label('Native_name')
      .required(t('common:pleaseEnterLeastOneDigitForNative'))
      .matches(/^[a-z|A-Z]+$/, t('common:englishChkName')),
  });
};
