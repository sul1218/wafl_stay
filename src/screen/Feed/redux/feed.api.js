import {BASE_URL} from '../../../config';
import {API} from '../../../helpers/api.helper';

export const getFeedList = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/list2?per_page=${data.per_page}&curr_page=${data.curr_pgae}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getFeedView = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/view2/${data.feedId}${
      data.hotelId &&
      `?hotel_id=${data.hotelId}&per_page=${data?.per_page}&curr_page=${data?.curr_page}&view_by=${data?.view_by}`
    }`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const getBestFeeds = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/best?per_page=${data.per_page}&curr_pgae=${data.curr_pgae}&sort_by=${data.sort_by}`,
  }).then(response => {
    return response;
  });
};
export const getFeedViewComments = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/view/comments/${data?.feedId}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};

export const feedDetailApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/detail-jwt`,
    data: data,
  }).then(response => {
    return response.data;
  });
};

export const getFeedWriteComments = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/write/comments`,
    data: data.body,
  }).then(response => {
    return response.data;
  });
};
export const getFeedListSearch = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/list/${data.search_word}?per_page=${data.per_page}&curr_pgae=${data.curr_pgae}&sort_by=${data.sort_by}`,
    lang: data?.lang,
  }).then(response => {
    return response.data;
  });
};
export const getFeedFavorite = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/favor/${data}`,
  }).then(response => {
    return response.data;
  });
};

export const getFeedNearby = ({data, lang}) => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/nearby/${data}`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};

export const deleteComment = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/delete/comments`,
    data: data?.api_body,
  }).then(response => {
    return response.data;
  });
};

export const updateComment = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/update/comments`,
    data: data,
  }).then(response => {
    return response.data;
  });
};
export const feedFollow = ({data, lang}) => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/user/follow/${data}`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};
export const yourFeedList = ({data, lang}) => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/your/list/${data.user_seq}?per_page=${data.per_page}&curr_pgae=${data.curr_pgae}&sort_by=${data.sort_by}`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};
export const getFeedLinked = ({data, lang}) => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/your/list/linked/${data.user_seq}?per_page=${data.per_page}&curr_pgae=${data.curr_pgae}&sort_by=${data.sort_by}`,
    lang: lang,
  }).then(response => {
    return response.data;
  });
};

export const feedLikeListApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/my/favor?per_page=${data?.per_page}&curr_pgae=${data?.curr_pgae}`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const themeApi = data => {
  return API.request({
    method: 'get',
    url: `${BASE_URL}/feed/tag/list`,
    lang: data?.lang,
  }).then(response => {
    return response;
  });
};

export const commentReportApi = data => {
  return API.request({
    method: 'post',
    url: `${BASE_URL}/feed/comm/report`,
    data: data,
  }).then(response => {
    return response.data;
  });
};
