import * as Yup from 'yup';

export const ValidationSchema = t => {
  return Yup.object().shape({
    user_id: Yup.string()
      .label('User_Id')
      .required(t('common:enterValidEmailAddress'))
      .matches(
        /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        t('common:enterValidEmailType'),
      ),
    user_pwd: Yup.string()
      .label('User_Pwd')
      // .matches(
      //   /^(?=.*[a-z])(?=.*\d)(?=.*[\W_])[a-zA-Z\d\W_]{8,}$/,
      //   t('common:combinationForPassword'),
      // )
      .required(t('common:requiredPassword'))
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
  });
};
