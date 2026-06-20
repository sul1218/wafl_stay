import * as Yup from 'yup';

export const activityData = t => {
  return [
    {
      heading: t('common:accountInformation'),
      subItem: [
        {
          title: t('common:editMyInformation'),
          nav: 'Profile',
        },
        
        {
          title: t('common:productPaymentHistory'),
          nav: 'PayList',
        },
        
        {
          title: t('common:notificationHistory'),
          nav: 'Push',
        },
        /*
        {
          title: t('common:accommodationVoucherDetails'),
          nav: 'CouponList',
        },
        */
      ],
    },
    {
      heading: t('common:myActivity'),
      subItem: [
        {
          title: t('common:reservationDetail'),
          nav: 'ReservationTab',
        },
        /* 내가쓴 리뷰 */
        {
          title: t('common:reviewWrittenByMe'),
          nav: 'Review',
        },
        
        {
          title: t('common:wishList'),
          nav: 'LikeList',
        },
        //참여한 이벤트
        {
          title: t('common:participatedEvent'),
          nav: 'MyEventListPage',
        },
        
      ],
    },
    {
      heading: t('common:etc'),
      subItem: [
        /* 자주 묻는 질문
        {
          title: t('common:frequentlyAskedQuestions'),
          nav: 'Faq',
        },
        */
        {
          title: t('common:termsOfUse'),
          nav: 'Terms',
        },
        {
          title: t('common:privacyPolicy'),
          nav: 'Private',
        },
        // {
        //   title: t('common:openSourceLicense'),
        //   nav: 'Agree',
        // },
      ],
    },
  ];
};

export const tabs = t => {
  return [
    {
      id: 1,
      title: t('common:feed'),
    },
    {
      id: 2,
      title: t('common:waffler'),
    },
    {
      id: 3,
      title: t('common:activityIndex'),
    },
    // {
    //   id: 4,
    //   title: t('common:wallet'),
    // },
    {
      id: 5,
      title: t('common:myPage'),
    },
  ];
};

export const tabsForWishList = t => {
  return [
    {
      id: 1,
      title: t('common:hotelWishList'),
    },
    {
      id: 2,
      title: t('common:feedLikeList'),
    },
  ];
};

export const months = t => {
  return [
    {
      id: 1,
      month: t('common:all'),
    },
    {
      id: 2,
      month: '1',
    },
    {
      id: 3,
      month: '2',
    },
    {
      id: 4,
      month: '3',
    },
  ];
};
export const reservationTab = t => {
  return [
    {
      id: 1,
      title: t('common:planToVisit'),
    },
    {
      id: 2,
      title: t('common:historyOfVisitCompletion'),
    },
    {
      id: 3,
      title: t('common:refundCompletedDetail'),
    },
  ];
};

export const ValidationSchemaUserInfo = t => {
  return Yup.object().shape({
    user_mobile: Yup.string()
      .label('PhoneNumber')
      .required(t('common:pleaseEnterYourMobileNumber2')),
    //sendAuthentication: Yup.boolean().object('sendAuthentication').required(t('common:sendingAuthenticationNumberButton')),
    // sendAuthentication_number: Yup.string()
    //   .label('VerificationCode')
    //   .required(t('common:pleaseEnterVerification')),
  });
};

export const ValidationSchemaForWrite = t => {
  return Yup.object().shape({
    user_pwd_old: Yup.string()
      .label('UserPwdOld')
      .required(t('common:oldPasswordTitle'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
    user_pwd_new: Yup.string()
      .label('UserPwdNew')
      .required(t('common:newPasswordTitle'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
    user_pwd_new2: Yup.string()
      .label('UserPwdNew2')
      .required(t('common:newPasswordTitle2'))
      .matches(
        /^(?=.*[a-z])(?=.*\d)(?=.*[~`!@#$%^&*()-_+={}[]|:;"`<>,.?])[A-Za-z\d~`!@#$%^&*()-_+={}[]|:;"`<>,.?]{8,}$/,
        t('common:combinationForPassword'),
      )
      .min(8, t('common:passwordMinLength'))
      .max(16, t('common:passwordMaxLength')),
  });
};
