import React, {useState, useEffect, useMemo} from 'react';
import {
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  Text,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import ModalComponent from '../../components/Inc/Modal'; //Modal

import commonStyles from '../../assets/styles/common';
import modalStyles from '../../assets/styles/modal';
import feedVStyles from '../../assets/styles/feedVideo';
import buttonStyles from '../../assets/styles/button';
import textStyles from '../../assets/styles/text';
import ButtonComponent from '../../components/Inc/ButtonComponent';

import MoreMenu from './_ReviewMenu';
import {useDispatch, useSelector} from 'react-redux';
import {feedCreators} from './redux/feed.action';
import FastImage from 'react-native-fast-image';
import {FeedCommentsLoader} from '../../components/skeltonLoaders/feedLoader/FeedCommentsLoader';
import {Var} from '../../assets/styles/var';
import layoutStyles from '../../assets/styles/layout';
import {useNavigation} from '@react-navigation/native';
import {cutStringAfterT} from '../../utils/functions';
import ReportModal from './components/reportModal';

const FeedReview = ({itemId, setCcount}) => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const selectedLanguageCode = i18n.language;
  const {loginUser, user, userDetails} = useSelector(state => state.user);

  //feedUpdate
  const dispatch = useDispatch();
  const [modalVisible, setmodalVisible] = useState(false);
  const [modalVisibleReport, setModalVisibleReport] = useState(false);
  const [modalVisible2, setmodalVisible2] = useState(false);
  const [modalVisible3, setmodalVisible3] = useState(false);
  const [commentModify, setCommentModify] = useState(false);
  const [commentDelete, setCommentDelete] = useState(false);
  const [commentReport, setCommentReport] = useState(false);
  const [reply, setReply] = useState(false);
  const [replyIndex, setReplyIndex] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [commentTextModi, setCommentTextModi] = useState('');
  const [commentUserSeq, setCommentUserSeq] = useState(0);
  const [commentReply, setCommentReply] = useState('');

  const screenWidth = Dimensions.get('window').width;

  const {feedView, feedViewComments} = useSelector(state => state.feedStates);

  useEffect(() => {
    if (commentDelete) {
      console.log('xxxxx-> delete api chali');
      dispatch(
        feedCreators.feedDeleteComments({
          api_body: {
            commt_seq: commentSeq,
          },
          data: itemId,
          itemId: itemId,
          feedId: itemId,
        }),
      );
    }
  }, [commentDelete]);

  useEffect(() => {
    console.log('xxxxx-> comment api chali');

    dispatch(
      feedCreators.feedViewCommentsAction({
        data: {
          lang: selectedLanguageCode,
          feedId: itemId,
        },
        itemId: itemId,
      }),
    );
  }, []);

  const fnOpenModal = (seq, str, idx) => {
    setCommentUserSeq(idx);
    setmodalVisible(true);
    setCommentSeq(seq);
    setCommentTextModi(str);
  };

  const {feedViewCommentsLoader, commentReportLoading} = useSelector(
    state => state?.loadingStates,
  );
  const [commentSeq, setCommentSeq] = useState(null);

  const postComment = () => {
    if (commentText === '') {
      Alert.alert('please write a comments');
      return false;
    }
    dispatch(
      feedCreators.feedWriteComments({
        body: {
          feed_id: itemId,
          commt_depth: 0,
          parent_seq: 0,
          commt_desc: commentText,
        },
      }),
    );
    setCommentText('');
  };

  const CommentUpdate = () => {
    dispatch(
      feedCreators.feedUpdateComments({
        body: {
          commt_seq: commentSeq,
          commt_desc: commentTextModi,
          feedId: feedView[0]?.feed_id,
          itemId: itemId,
        },
      }),
    );
    setCommentText('');
    setmodalVisible2(false);
    setCommentModify(false);
  };

  const handleCommentReply = id => {
    setCommentReply('');
    setReply(!reply);

    dispatch(
      feedCreators.feedWriteComments({
        body: {
          feed_id: itemId,
          commt_depth: 1,
          parent_seq: id,
          commt_desc: commentReply,
        },
      }),
    );
  };

  const handleCommentReport = () => {
    dispatch(
      feedCreators.feedCommentReport({
        user_seq: userDetails?.user_seq,
        report_user_seq: commentUserSeq,
        report_comment_seq: commentSeq,
      }),
    );
  };

  const renderItem = ({item, index}) => {
    return (
      <>
        <View
          style={{
            paddingVertical: 10,
            marginVertical: 5,
          }}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
            }}>
            <View
              style={{
                width: '15%',
                alignItems: 'center',
              }}>
              {item?.writer?.profile_img === '' ? (
                <FastImage
                  style={[commonStyles.profile, feedVStyles.reviewProfile]}
                  source={require('../../assets/img/img_profile.png')}
                />
              ) : (
                <FastImage
                  style={[commonStyles.profile, feedVStyles.reviewProfile]}
                  source={{uri: item?.writer?.profile_img}}
                />
              )}
            </View>
            <View style={{width: '70%', flexDirection: 'column'}}>
              <View
                style={{
                  width: '100%',
                  height: 25,
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: Var.defaultFontMedium,
                    color: '#222133',
                    marginRight: 4,
                  }}>
                  {item?.writer?.nick_name}
                </Text>
                <Text
                  style={{
                    fontSize: 10,
                    fontFamily: Var.defaultFont,
                    color: '#999999',
                    marginTop: 4,
                  }}>
                  {item?.comment_dtm}
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'column',
                }}>
                <TouchableOpacity
                  style={feedVStyles.reviewBtn}
                  onPress={() => {
                    setReply(!reply);
                    setReplyIndex(index);
                  }}>
                  <Text style={feedVStyles.reviewBtnText}>
                    {t('common:writeReply')}
                  </Text>
                </TouchableOpacity>
                {reply && replyIndex === index ? (
                  <View style={feedVStyles.reviewWrite}>
                    <TextInput
                      style={feedVStyles.reviewWriteInput}
                      multiline={true}
                      value={commentReply}
                      onChangeText={value => setCommentReply(value)}
                    />
                    <TouchableOpacity
                      onPress={() => handleCommentReply(item?.comment_id)}
                      style={[buttonStyles.bgBlue, feedVStyles.reviewWriteBtn]}>
                      <FastImage
                        source={require('../../assets/img/icon_write.png')}
                        style={feedVStyles.iconReviewWrite}
                      />
                    </TouchableOpacity>
                  </View>
                ) : null}
              </View>
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: Var.defaultFontBold,
                }}>
                {item?.comment_desc}
              </Text>

              {item?.reply.map(rep => {
                return (
                  <>
                    <View style={{flexDirection: 'row', marginTop: 5}}>
                      <View>
                        {rep?.writer?.profile_img === '' ? (
                          <FastImage
                            style={[
                              commonStyles.profile,
                              feedVStyles.reviewProfile,
                            ]}
                            source={require('../../assets/img/img_profile.png')}
                          />
                        ) : (
                          <FastImage
                            style={[
                              commonStyles.profile,
                              feedVStyles.reviewProfile,
                            ]}
                            source={{uri: item?.writer?.profile_img}}
                          />
                        )}
                      </View>
                      <View style={{marginLeft: 10}}>
                        <View style={{flexDirection: 'row'}}>
                          <Text style={{marginRight: 5}}>
                            {rep?.writer?.nick_name}
                          </Text>
                          <Text>{cutStringAfterT(rep?.comment_dtm)}</Text>

                          <TouchableOpacity
                            style={{
                              width: '15%',
                              alignItems: 'center',
                            }}
                            onPress={() => {
                              fnOpenModal(
                                rep?.comment_id,
                                rep?.comment_desc,
                                rep?.writer?.user_seq,
                              );
                            }}>
                            <Image
                              source={require('../../assets/img/icon_more_menu.png')}
                              style={{
                                resizeMode: 'contain',
                                height: 15,
                                width: 10,
                              }}
                            />
                          </TouchableOpacity>
                        </View>
                        <Text>{rep?.comment_desc}</Text>
                      </View>
                    </View>
                    {commentModify === true &&
                    rep?.comment_id === commentSeq ? (
                      <View style={{marginTop: 12, width: '100%'}}>
                        <View style={feedVStyles.reviewWrite}>
                          <TextInput
                            style={feedVStyles.reviewWriteInput}
                            multiline={true}
                            value={commentTextModi}
                            onChangeText={setCommentTextModi}
                          />
                          <TouchableOpacity
                            onPress={() => setmodalVisible2(true)}
                            style={[
                              buttonStyles.bgBlue,
                              feedVStyles.reviewWriteBtn,
                            ]}>
                            <FastImage
                              source={require('../../assets/img/icon_write.png')}
                              style={feedVStyles.iconReviewWrite}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    ) : null}
                  </>
                );
              })}
            </View>
            <TouchableOpacity
              style={{
                width: '15%',
                alignItems: 'center',
              }}
              onPress={() => {
                fnOpenModal(
                  item?.comment_id,
                  item?.comment_desc,
                  item?.writer?.user_seq,
                );
              }}>
              <Image
                source={require('../../assets/img/icon_more_menu.png')}
                style={{resizeMode: 'contain', height: 15, width: 10}}
              />
            </TouchableOpacity>
          </View>

          {/*write coment*/}

          {commentModify === true && item?.comment_id === commentSeq ? (
            <View style={{marginTop: 12}}>
              <View style={feedVStyles.reviewWrite}>
                <TextInput
                  style={feedVStyles.reviewWriteInput}
                  multiline={true}
                  value={commentTextModi}
                  onChangeText={setCommentTextModi}
                />
                <TouchableOpacity
                  onPress={() => setmodalVisible2(true)}
                  style={[buttonStyles.bgBlue, feedVStyles.reviewWriteBtn]}>
                  <FastImage
                    source={require('../../assets/img/icon_write.png')}
                    style={feedVStyles.iconReviewWrite}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ) : null}
        </View>
      </>
    );
  };

  useEffect(() => {
    setCcount(feedViewComments?.totalCnt);
  }, [feedViewComments?.totalCnt]);
  return (
    <View>
      {/*coment count*/}
      <Text style={modalStyles.bottomTitle}>
        {t('common:comment')}
        {''} {feedViewComments?.totalCnt}
      </Text>
      <Text style={feedVStyles.reviewNotice}>{t('common:commentTxt')}</Text>
      {/*write coment*/}
      <View style={feedVStyles.reviewWrite}>
        <TextInput
          placeholder={t('common:enterComment')}
          style={feedVStyles.reviewWriteInput}
          multiline={true}
          value={commentText}
          onChangeText={setCommentText}
        />
        <TouchableOpacity
          style={[buttonStyles.bgBlue, feedVStyles.reviewWriteBtn]}
          onPress={() => postComment()}>
          <FastImage
            source={require('../../assets/img/icon_write.png')}
            style={feedVStyles.iconReviewWrite}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={feedViewCommentsLoader ? [] : feedViewComments?.dataList}
        contentContainerStyle={{paddingBottom: 100}}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={
          feedViewCommentsLoader ? (
            <FeedCommentsLoader />
          ) : (
            <>
              <View
                style={{
                  width: screenWidth / 1.1,
                }}>
                <View style={[layoutStyles.noContWrap]}>
                  <FastImage
                    source={require('../../assets/img/img_noplan.png')}
                    style={layoutStyles.noplanImg}
                  />
                  <Text style={layoutStyles.commentTxt}>No Comments here</Text>
                </View>
              </View>
            </>
          )
        }
      />

      <ModalComponent
        modalVisible={modalVisible}
        setModalVisible={setmodalVisible}
        modalAlign={modalStyles.bottom}
        modalType={modalStyles.bottomView}
        onClose={() => setmodalVisible(false)}>
        <MoreMenu
          setmodalVisible={setmodalVisible}
          setCommentModify={setCommentModify}
          setCommentDelete={setCommentDelete}
          commentReport={commentReport}
          report={handleCommentReport}
          commentUserSeq={commentUserSeq}
          setModalVisibleReport={setModalVisibleReport}
          userSeq={userDetails?.user_seq}
        />
      </ModalComponent>

      <ModalComponent
        modalVisible={modalVisible2}
        setModalVisible={setmodalVisible2}
        onClose={() => setmodalVisible2(false)}
        closeNav={'Tab1'}>
        <Text style={textStyles.modalText}>{t('common:wantEditComment')}</Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:close')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => {
              setmodalVisible2(!modalVisible2);
            }}
          />
          <ButtonComponent
            title={t('common:Confirm')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() => {
              if (commentModify === true) {
                CommentUpdate();
              }
            }}
          />
        </View>
      </ModalComponent>

      <ModalComponent
        modalVisible={modalVisible3}
        setModalVisible={setmodalVisible3}
        closeNav={'Tab1'}>
        <Text style={textStyles.modalText}>
          {t('common:tabRequires')} {'\n'}
          {t('common:wouldYouWantLogin')}
        </Text>
        <View style={[buttonStyles.roomButton, buttonStyles.wrapSpace]}>
          <ButtonComponent
            title={t('common:close')}
            style={[
              buttonStyles.bgWhite,
              buttonStyles.btnSm,
              buttonStyles.many,
            ]}
            textType={[buttonStyles.fontBlack, buttonStyles.font15]}
            onPress={() => {
              setmodalVisible3(false);
            }}
          />
          <ButtonComponent
            title={t('common:doLogin')}
            style={[buttonStyles.bgBlue, buttonStyles.btnSm, buttonStyles.many]}
            textType={[buttonStyles.fontWhite, buttonStyles.font15]}
            onPress={() =>
              navigation.navigate('Tab1', {
                screen: 'Login',
                params: {nav: 'Tab5'},
              })
            }
          />
        </View>
      </ModalComponent>
      <ModalComponent
        modalVisible={modalVisibleReport}
        setModalVisible={setModalVisibleReport}
        // onClose={() => setModalVisible(false)}
      >
        <ReportModal setModalVisible={setModalVisibleReport} />
      </ModalComponent>
    </View>
  );
};

export default FeedReview;
