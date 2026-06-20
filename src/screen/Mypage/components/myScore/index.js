import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import ModalComponent from '../../../../components/Inc/Modal';
import layoutStyles from '../../../../assets/styles/layout';
import myStyles from '../../../../assets/styles/mypage';
import ModalScore from '../../_ModalScore';
import FastImage from 'react-native-fast-image';
import {useDispatch, useSelector} from 'react-redux';
import {myPageCreators} from '../../redux/myPage.action';

const MyScore = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const fnOpenModal = () => {
    setModalVisible(true);
  };
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const selectedLanguageCode = i18n.language;
  const {scores} = useSelector(state => state.userPage);
  const {userDetails} = useSelector(state => state.user);

  useEffect(() => {
    dispatch(
      myPageCreators.score({
        lang: selectedLanguageCode,
        idx: userDetails?.user_seq,
      }),
    );
  }, []);
  return (
    <SafeAreaView style={layoutStyles.container}>
      <ScrollView>
        <View style={[layoutStyles.pageBottom, myStyles.contWrap]}>
          {/* data list */}
          <View style={myStyles.topWrap}>
            <View style={[myStyles.iconScoreBig, myStyles.iconRed]}>
              <Text style={myStyles.iconScoreTxtBig}>B</Text>
            </View>
            <View style={myStyles.infoWrap}>
              <Text style={myStyles.infoTxt}>
                {t('common:myGrade')} :{' '}
                <Text style={myStyles.bold}>{scores?.Rating}</Text>
              </Text>
              <Text style={myStyles.infoTxt}>
                {t('common:rankingScore')} :{' '}
                <Text style={myStyles.bold}>{scores?.Point}</Text>
              </Text>
              <Text style={myStyles.infoTxt}>
                {t('common:toNextLevel')}{' '}
                <Text style={myStyles.bold}>
                  {scores?.NextPoint} {t('common:point')}
                </Text>{' '}
                {t('common:left')}
              </Text>
              <View style={[layoutStyles.flexRowStart, myStyles.infoTxt]}>
                <Text style={myStyles.infoTxtQuestion}>
                  {t('common:aboutScore')}
                </Text>
                <TouchableOpacity onPress={fnOpenModal}>
                  <FastImage
                    source={require('../../../../assets/img/icon_question.png')}
                    style={myStyles.iconQuestion}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <View style={[myStyles.scoreWrap]}>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_ranking.png')}
                style={myStyles.iconScoreItem}
              />
              <Text style={myStyles.scoreTxt}>{t('common:reviewRanking')}</Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.Ranking}</Text>
                /5
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_feed_black.png')}
                style={myStyles.iconScoreItem2}
              />
              <Text style={myStyles.scoreTxt}>
                {t('common:feedRegistration')}
              </Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.CountFeed}</Text>
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_review_write.png')}
                style={myStyles.iconScoreItem3}
              />
              <Text style={myStyles.scoreTxt}>
                {t('common:registerReview')}
              </Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.CountReview}</Text>
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_like_black.png')}
                style={myStyles.iconScoreItem4}
              />
              <Text style={myStyles.scoreTxt}>{t('common:wish')}</Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.CountWish}</Text>
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_share.png')}
                style={myStyles.iconScoreItem5}
              />
              <Text style={myStyles.scoreTxt}>{t('common:shareVideo')}</Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.Share}</Text>
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_reservation.png')}
                style={myStyles.iconScoreItem2}
              />
              <Text style={myStyles.scoreTxt}>
                {t('common:hotelReservation')}
              </Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.CountReserver}</Text>
              </Text>
            </View>
            <View style={[myStyles.scoreItem]}>
              <FastImage
                source={require('../../../../assets/img/icon_event.png')}
                style={myStyles.iconScoreItem5}
              />
              <Text style={myStyles.scoreTxt}>
                {t('common:participateEvent')}
              </Text>
              <Text style={myStyles.scoreNum}>
                <Text style={myStyles.bold}>{scores?.Participate}</Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      {/*alert 알럿 */}
      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}>
        <ModalScore setModalVisible={setModalVisible} />
      </ModalComponent>
    </SafeAreaView>
  );
};

export default MyScore;
