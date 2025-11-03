const url = "http://localhost:5000";
export const urlRoutes = {
  adminUrls: {
    adminDataUrl: url + "/admin",
    orderUrl: url + "/order",
    reserVationUrl: url + "/reservation",
    fullMenuUrl: url + "/menu/fullMenu",
    confirmReservationUrl: url + "/reservation/confirm-reservation",
    adminCheckUrl: url + "/order/admin-check",
    loginUrl: url + "/admin/login",
    last30DaySaleUrl: url + "/sale/last-30-days",
  },
  userUrls: {
    menuUrl: url + `/menu`,
    orderUrl: url + `/order`,
    userUrl: url + `/user`,
    loginUrl: url + `/user/login`,
    signUpUrl: url + `/user`,
    logoutUrl: url + `/user/logout`,
    reservationUrl: url + `/reservation`,
    forgetPassword: url + `/user/forget-password`,
    resetPassword: url + `/user/reset-password`,
  },
};
