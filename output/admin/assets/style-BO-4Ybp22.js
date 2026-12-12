// 采集缺文件补丁：Live（活动直播）页步骤条 <Steps>/<Step> 的按需拆分 chunk。
// 原站该文件已 404（Vite 旧 hash 残留），这里用最小兼容实现顶上，
// 只为让「活动直播」页可正常渲染，不追求 element-plus 的完整样式。
var Step = {
  name: 'ElStep',
  inheritAttrs: false,
  props: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    status: { type: String, default: '' },
    icon: { type: null, default: null }
  },
  setup: function (props) {
    return function () { return props.title || null; };
  }
};

var Steps = {
  name: 'ElSteps',
  inheritAttrs: false,
  props: {
    active: { type: Number, default: 0 },
    direction: { type: String, default: '' },
    simple: { type: Boolean, default: false },
    finishStatus: { type: String, default: '' },
    processStatus: { type: String, default: '' },
    alignCenter: { type: Boolean, default: false },
    space: { type: [Number, String], default: '' }
  },
  setup: function (props, ctx) {
    return function () {
      return ctx.slots && ctx.slots.default ? ctx.slots.default() : null;
    };
  }
};

export { Step as n, Steps as t };
