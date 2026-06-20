import * as Yup from 'yup';

export const ValidationSchemaForWrite = t => {
  return Yup.object().shape({
    feed_title : Yup.string().label('Feed_title').required(t('common:feedTitleEmpty')),
    feed_desc : Yup.string().label('Feed_desc').required(t('common:feedDescEmpty')),
    //hotel_seq : Yup.string().label('Hotel_seq').required(t('common:feedSeqmpty')),
  });
};
