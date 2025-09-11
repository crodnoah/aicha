// pages/wallet/wallet.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    balance: '1,234.56',
    transactions: [
      { id: 1, type: '收入', amount: '+ 2,000.00', description: '工资', date: '2024-07-15' },
      { id: 2, type: '支出', amount: '- 15.00', description: '午餐', date: '2024-07-15' },
      { id: 3, type: '支出', amount: '- 300.00', description: '购物', date: '2024-07-14' },
      { id: 4, type: '收入', amount: '+ 100.00', description: '红包', date: '2024-07-13' }
    ],
    showModal: false,
    newTransaction: {
      description: '',
      amount: '',
      type: '收入' // 默认类型为收入
    }
  },

  showAddModal: function() {
    this.setData({ showModal: true });
  },

  hideAddModal: function() {
    this.setData({ showModal: false });
  },

  onDescriptionInput: function(e) {
    this.setData({ 'newTransaction.description': e.detail.value });
  },

  onAmountInput: function(e) {
    this.setData({ 'newTransaction.amount': e.detail.value });
  },

  onTypeChange: function(e) {
    this.setData({ 'newTransaction.type': e.detail.value });
  },

  addTransaction: function() {
    const { newTransaction, transactions } = this.data;
    if (!newTransaction.description || !newTransaction.amount) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      });
      return;
    }

    const date = new Date();
    const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    const amountPrefix = newTransaction.type === '收入' ? '+ ' : '- ';

    const newTx = {
      id: transactions.length + 1,
      type: newTransaction.type,
      amount: amountPrefix + parseFloat(newTransaction.amount).toFixed(2),
      description: newTransaction.description,
      date: formattedDate
    };

    this.setData({
      transactions: [newTx, ...transactions],
      showModal: false,
      newTransaction: {
        description: '',
        amount: '',
        type: '收入'
      }
    });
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
