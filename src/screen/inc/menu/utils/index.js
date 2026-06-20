export const newsObject = t => {
  return [
    
    {
      id: '1',
      title: t('common:event'),
      nav: t('common:event'),
    },
    {
      id: '2',
      title: t('common:special'),
      nav: t('common:special'),
    },
    {
      id: '3',
      title: t('common:magazine'),
      nav: t('common:magazine'),
    },
    
    {
      id: '4',
      title: t('common:notice'),
      nav: t('common:notice'),
    },
  ];
};

export const WaffleCategoryItems = t => {
  return [
    {
      id: 1,
      title: t('common:hotelReservation'),
      img: require('../../../../assets/img/cate_hotel.png'),
      nav: '',
    },
    {
      id: 2,
      title: t('common:overseasTravel'),
      img: require('../../../../assets/img/cate_abroad.png'),
    },
    {
      id: 3,
      title: t('common:recommandedTour'),
      img: require('../../../../assets/img/cate_recommend.png'),
    },
    {
      id: 4,
      title: t('common:golfTrip'),
      img: require('../../../../assets/img/cate_golf.png'),
    },
    {
      id: 5,
      title: t('common:reviewRanking'),
      img: require('../../../../assets/img/cate_review.png'),
    },
    {
      id: 6,
      title: t('common:travelPackage'),
      img: require('../../../../assets/img/cate_package.png'),
    },
    {
      id: 7,
      title: t('common:accounmadationVoucher'),
      img: require('../../../../assets/img/cate_coupon.png'),
    },
    {
      id: 8,
      title: t('common:waffleBlog'),
      img: require('../../../../assets/img/cate_blog.png'),
    },
    {
      id: 9,
      title: t('common:news'),
      img: require('../../../../assets/img/cate_notice.png'),
    },
  ];
};

export const activityContent = t => {
  return [
    {
      id: '1',
      title: t('common:feed'),
      nav: 'Mypage',
    },
    {
      id: '2',
      title: t('common:waffler'),
      nav: 'Mypage',
    },
    {
      id: '3',
      title: t('common:activityIndex'),
      nav: 'Mypage',
    },
    /*
    {
      id: '4',
      title: t('common:wallet'),
      nav: 'Mypage',
    },
    */
    {
      id: '5',
      title: t('common:myPage'),
      subDrop: [
        {
          id: '11',
          title: t('common:editMyInformation'),
          nav: 'Profile',
        },
        /*
        {
          id: '12',
          title: t('common:membershipInformation'),
          nav: 'PayList',
        },
        */
        {
          id: '13',
          title: t('common:notificationHistory'),
          nav: 'Push',
        },
        /*
        {
          id: '14',
          title: t('common:accommodationVoucherDetails'),
          nav: 'CouponList',
        },
        */
        {
          id: '15',
          title: t('common:reservationDetail'),
          nav: 'Tab3',
        },
        /*
        {
          id: '16',
          title: t('common:reviewWrittenByMe'),
          nav: 'Review',
        },
        */
        {
          id: '17',
          title: t('common:wishList'),
          nav: 'LikeList',
        },
        /*
        {
          id: '18',
          title: t('common:participatedEvent'),
          nav: 'MyEventListPage',
        },
        */
        /*
        {
          id: '19',
          title: t('common:frequentlyAskedQuestions'),
          nav: 'Faq',
        },
        */
        {
          id: '20',
          title: t('common:termsOfUse'),
          nav: 'Terms',
        },
        {
          id: '21',
          title: t('common:privacyPolicy'),
          nav: 'Private',
        },
        // {
        //   id: '21',
        //   title: t('common:openSourceLicense'),
        //   nav: 'Agree',
        // },
      ],
    },
  ];
};
