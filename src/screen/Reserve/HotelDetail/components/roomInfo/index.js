import React from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions, ScrollView, SafeAreaView } from 'react-native';
import ModalHeader from '../../../../Search/components/modalHeader';
import { useTranslation } from 'react-i18next';
import RenderHotelImages from '../renderhotelImages';
import WebView from 'react-native-webview';

const RoomInfo = ({ setRoomInfoVisible, info }) => {
  const { t } = useTranslation();
  const screenWidth = Dimensions.get('window').width;
  const descriptions = info?.rates[0]?.room_detail?.descriptions;


  const pageHtml = `
      <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="initial-scale=1.0, maximum-scale=1.0">
            <meta http-equiv="X-UA-Compatible" content="ie=edge">
            <style>
            p:nth-child(2) {margin-bottom : 45px;}
            </style>
          </head>
          <body>
          ${descriptions.join('')}
          </body>
        </html>
      `;
  return (
    <SafeAreaView style={{ flex: 1 }}>

      <View style={{ flex: 1 }}>

        <ModalHeader
          title={t('common:roomInfoModal')}
          setModal={setRoomInfoVisible}

        />
        <View
          style={styles.marginTop10}
        >
          <FlatList
            data={info?.room_images}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            renderItem={({ item, index }) => (
              <RenderHotelImages
                item={item}
                index={index}
                imageLength={info?.room_images?.length}
                title={t('common:roomGallery')}
                galleryImages={info?.room_images}
                imageStyles={{
                  borderRadius: 10,
                  width: screenWidth - 20,
                  marginHorizontal: 10,
                }}
                setRoomInfoVisible={setRoomInfoVisible}
              />
            )}
          />
        </View>

        <View
          style={styles.headingView}
        >
          <ScrollView
            style={{ width: '100%' }}
            contentContainerStyle={{ flexGrow: 1 }}
          >
            {/* <Text style={styles.titleText}>
          {info?.rates[0]?.room_detail?.bed_groups}
        </Text>
        <Text>{info?.rates[0]?.room_detail?.room_size}</Text>
        <View style={styles.marginTop20}>
          <FlatList
            data={info?.rates[0]?.room_detail?.romm_add_info}
            renderItem={({item}) => {
              return (
                <>
                  <View style={styles.subDetailView}>
                    {item?.use_title ? (
                      <Text style={[styles.titleText, {marginRight: 5}]}>
                        {item?.title}
                      </Text>
                    ) : null}
                    <Text>{item?.desc}</Text>
                  </View>
                </>
              );
            }}
          />
        </View> */}

            <WebView
              style={{ flex: 1, width: '100%' }}
              source={{ html: pageHtml }}
            />
          </ScrollView>

        </View>

      </View>

    </SafeAreaView>
  );
};

export default RoomInfo;

const styles = StyleSheet.create({
  titleText: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  headingView: { width: '100%', marginTop: 15, paddingHorizontal: 15 , flex: 1 , marginBottom: 30},
  marginTop20: { marginTop: 20 },
  subDetailView: {
    flexDirection: 'row',
    marginBottom: 10,

    flexWrap: 'wrap',
  },
  marginTop10: { marginTop: 10 },
});
