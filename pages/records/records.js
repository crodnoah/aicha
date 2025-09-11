// pages/records/records.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    monthlyOverview: {
      income: '12,000.00',
      expense: '5,500.00',
      balance: '6,500.00'
    },
    creditCards: [
      {
        id: 1,
        bank: '招商银行',
        number: '**** **** **** 1234',
        statementDate: '每月10日',
        dueDate: '每月28日',
        repayment: '3,500.00'
      },
      {
        id: 2,
        bank: '浦发银行',
        number: '**** **** **** 5678',
        statementDate: '每月15日',
        dueDate: '下月3日',
        repayment: '1,200.00'
      }
    ],
    salary: {
      base: '8,000.00',
      bonus: '4,000.00',
      deductions: '500.00',
      total: '11,500.00'
    },
    repayments: [
      { id: 1, name: '房贷', amount: '4,000.00', dueDate: '每月20日' },
      { id: 2, name: '车贷', amount: '1,500.00', dueDate: '每月15日' }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})
