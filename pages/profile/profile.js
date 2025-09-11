// pages/profile/profile.js
Page({
  data: {
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    // 个人信息
    name: '张三',
    phone: '138****8888',
    email: 'zhangsan@example.com',
    // 编辑状态
    isEditing: false,
    tempName: '',
    tempPhone: '',
    tempEmail: ''
  },
  onLoad: function () {
    if (getApp().globalData.userInfo) {
      this.setData({
        userInfo: getApp().globalData.userInfo,
        hasUserInfo: true
      })
    } else if (this.data.canIUse){
      // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
      // 所以此处加入 callback 以防止这种情况
      getApp().userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    } else {
      // 在没有 open-type=getUserInfo 版本的兼容处理
      wx.getUserInfo({
        success: res => {
          getApp().globalData.userInfo = res.userInfo
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    }
  },

  toggleEdit: function() {
    this.setData({
      isEditing: !this.data.isEditing,
      // 进入编辑状态时，将当前信息存入临时变量
      tempName: this.data.name,
      tempPhone: this.data.phone,
      tempEmail: this.data.email
    });
  },

  onNameInput: function(e) {
    this.setData({ tempName: e.detail.value });
  },

  onPhoneInput: function(e) {
    this.setData({ tempPhone: e.detail.value });
  },

  onEmailInput: function(e) {
    this.setData({ tempEmail: e.detail.value });
  },

  saveInfo: function() {
    this.setData({
      name: this.data.tempName,
      phone: this.data.tempPhone,
      email: this.data.tempEmail,
      isEditing: false
    });
    wx.showToast({
      title: '保存成功',
    });
  },

  getUserInfo: function(e) {
    getApp().globalData.userInfo = e.detail.userInfo
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    })
  }
})
