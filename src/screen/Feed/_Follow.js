import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import Text from '../../components/Inc/TextComponent';
import ButtonComponent from '../../components/Inc/ButtonComponent';
import {useTranslation} from 'react-i18next';

import modalStyles from '../../assets/styles/modal';
import textStyles from '../../assets/styles/text';
import buttonStyles from '../../assets/styles/button';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from './redux/feed.action';

const FollowAlert = props => {
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const dispatch = useDispatch();
  let item = props.item;
  const {feedFollowLoading} = useSelector(state => state?.loadingStates);

  const onFollow = itemId => {
    dispatch(
      feedCreators.feedFollow({
        data: itemId,
        lang: selectedLanguageCode,
      }),
    );
  };
  return (
    <View style={{width: '100%', height: 150}}>
      <Text style={modalStyles.bottomTitle}>{t('common:follow')}</Text>
      <Text style={textStyles.modalText}>
        {item?.feed_writer?.nick_name}
        {t('common:sir')}
        {t('common:likeTofollow')}
      </Text>
      <View style={[buttonStyles.wrap, buttonStyles.wrapSpace]}>
        {/*button cancel*/}
        <ButtonComponent
          onPress={() => props.setmodalVisibleFollow(false)}
          title={t('common:cancel')}
          style={[buttonStyles.bgWhite, buttonStyles.btnSm, buttonStyles.btn2]}
          textType={[buttonStyles.fontBlack, buttonStyles.font15]}
        />
        {/*button follow*/}
        <ButtonComponent
          onPress={() => onFollow(item?.feed_writer?.user_seq)}
          title={
            feedFollowLoading ? (
              <ActivityIndicator />
            ) : (
              <>
                {item?.this_follow ? t('common:unfollow') : t('common:follow')}
              </>
            )
          }
          style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.btn2]}
          textType={[buttonStyles.fontWhite, buttonStyles.font15]}
        />
      </View>
    </View>
  );
};

export default FollowAlert;
