import { BankData } from '../types';

export const BANKS: BankData[] = [
  {
    id: '803',
    name: '聯邦 New New',
    code: '803',
    newCustomer: {
      rate: 10.0,
      display: '10.000%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '10轉/10提',
      notes: '僅限開戶當月21日~次月20日'
    },
    oldCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '100萬',
      numericQuota: 1000000,
      transfers: '10轉/10提',
      notes: '舊戶身分即享 1.5%，逾 100 萬依牌告；新戶次月 21 日起轉舊戶'
    }
  },
  // O-Bank runs two stacked campaigns: an inbound-transfer program open to all
  // customers (2.25% up to 500k, 1.6% from 500k to 1M, six months from a single
  // inbound transfer of 50k+) and a first-month tiered bonus for brand-new
  // customers (10% up to 100k, 3% from 100k to 500k). Splitting on the union of
  // both sets of tier boundaries lets new and existing customers share one set
  // of rows.
  {
    id: '048-tier1',
    name: '王道 O-Bank (0~10萬)',
    code: '048',
    newCustomer: {
      rate: 10.0,
      display: '10.000%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/3提',
      notes: '新戶好禮 10萬內 10%，為期 1 個月'
    },
    oldCustomer: {
      rate: 2.25,
      display: '2.250%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/3提',
      notes: '他轉專案 50萬內 2.25%（單筆他行轉入 5 萬以上，享 6 個月）'
    }
  },
  {
    id: '048-tier2',
    name: '王道 O-Bank (10~50萬)',
    code: '048',
    newCustomer: {
      rate: 3.0,
      display: '3.000%',
      quota: '40萬',
      numericQuota: 400000,
      transfers: '10轉/3提',
      notes: '新戶好禮 10~50萬 3%，為期 1 個月'
    },
    oldCustomer: {
      rate: 2.25,
      display: '2.250%',
      quota: '40萬',
      numericQuota: 400000,
      transfers: '10轉/3提',
      notes: '他轉專案 50萬內 2.25%（單筆他行轉入 5 萬以上，享 6 個月）'
    }
  },
  {
    id: '048-tier3',
    name: '王道 O-Bank (50~100萬)',
    code: '048',
    newCustomer: {
      rate: 1.6,
      display: '1.600%',
      quota: '50萬',
      numericQuota: 500000,
      transfers: '10轉/3提',
      notes: '他轉專案 50~100萬 1.6%；新戶首月 50 萬以上依牌告'
    },
    oldCustomer: {
      rate: 1.6,
      display: '1.600%',
      quota: '50萬',
      numericQuota: 500000,
      transfers: '10轉/3提',
      notes: '他轉專案 50~100萬 1.6%'
    }
  },
  {
    id: '809',
    name: '凱基 Karry',
    code: '809',
    newCustomer: {
      rate: 9.0,
      display: '9.000%',
      quota: '5萬',
      numericQuota: 50000,
      transfers: '30次(共)',
      notes: '任務 6 選 1，優惠最長至 2027/06/29'
    },
    oldCustomer: {
      rate: 0,
      display: '無優惠',
      quota: '—',
      numericQuota: 0,
      transfers: '30次(共)',
      notes: '新戶專案限定，既有戶權益依銀行公告'
    }
  },
  {
    id: '012',
    name: '富邦奈米存',
    code: '012',
    newCustomer: {
      rate: 2.75,
      display: '2.750%',
      quota: '20萬',
      numericQuota: 200000,
      transfers: '5轉/5提',
      notes: '15萬內 1%、15~20萬 8%，開戶成功日起算 180 天（開戶活動至 2027/01/20）'
    },
    oldCustomer: {
      rate: 0.8,
      display: '0.800%',
      quota: '不限',
      numericQuota: Infinity,
      transfers: '5轉/5提',
      notes: '基本牌告利率'
    }
  },
  {
    id: '812',
    name: '台新 Richart',
    code: '812',
    newCustomer: {
      rate: 3.5,
      display: '3.500%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '5轉/5提',
      notes: '專案優惠利率'
    },
    oldCustomer: {
      rate: 1.8,
      display: '1.800%',
      quota: '100萬',
      numericQuota: 1000000,
      transfers: '5轉/5提',
      notes: '需解子帳戶任務'
    }
  },
  {
    id: '050',
    name: '臺灣企銀 Hokii',
    code: '050',
    newCustomer: {
      rate: 3.5,
      display: '3.500%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '20轉/12提',
      notes: '全新戶 3.5% 限 2 個月，不疊加任務加碼，期滿後 1.9%'
    },
    oldCustomer: {
      rate: 2.9,
      display: '2.900%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '20轉/12提',
      notes: '解任務最高加碼至 2.9% (基本 1.9%，完成 2 項任務 +0.5%、3 項 +1%)'
    },
    oldCustomerTaskNotMet: {
      rate: 1.9,
      display: '1.900%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '20轉/12提',
      notes: '未達任務條件時利率（基本利率）'
    }
  },
  {
    id: '806',
    name: '元大鑽金',
    code: '806',
    newCustomer: {
      rate: 12.0,
      display: '12.000%',
      quota: '5萬',
      numericQuota: 50000,
      transfers: '99次(共)',
      notes: '自開戶完成日起 1 個月，起息點 1 萬元'
    },
    oldCustomer: {
      rate: 0,
      display: '無優惠',
      quota: '—',
      numericQuota: 0,
      transfers: '99次(共)',
      notes: '無舊戶優惠利率，依活儲牌告計息；跨轉跨提每月共 99 次免手續費（登入禮另計）'
    }
  },
  {
    id: '108',
    name: '陽信 iSunny',
    code: '108',
    newCustomer: {
      rate: 3.2,
      display: '3.200%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '5轉/5提',
      notes: '解任務最高至 3.2% (牌告 0.7% + 新戶加碼 1% + 基礎任務 1% + 進階任務 0.5%)，新戶加碼限 30 萬內；任務加碼額度最高 50 萬，30 萬以上部分最高 2.2%'
    },
    newCustomerTaskNotMet: {
      rate: 1.7,
      display: '1.700%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '5轉/5提',
      notes: '未達加碼任務時利率（牌告 0.7% + 新戶加碼 1%，連續 3 個月）'
    },
    oldCustomer: {
      rate: 2.2,
      display: '2.200%',
      quota: '10~50萬',
      numericQuota: 500000,
      transfers: '5轉/5提',
      notes: '解任務最高至 2.2% (牌告 0.7% + 基礎任務 1% + 進階任務 0.5%)；計息額度依任務完成數 20~50 萬'
    },
    oldCustomerTaskNotMet: {
      rate: 0.7,
      display: '0.700%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '5轉/5提',
      notes: '未達任務條件時利率（牌告利率）'
    }
  },
  {
    id: '008',
    name: '華南 SnY',
    code: '008',
    newCustomer: {
      rate: 2.425,
      display: '2.425%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '20轉/10提',
      notes: '綁定華南永昌證券交割戶享 2.425%（活儲牌告 + 1.445%）；跨轉 20 次需前月平均餘額達 10 萬，未達 5轉/5提'
    },
    newCustomerTaskNotMet: {
      rate: 1.925,
      display: '1.925%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '20轉/10提',
      notes: '未綁證券交割戶時利率（活儲牌告 + 0.945%）；跨轉 20 次需前月平均餘額達 10 萬，未達 5轉/5提'
    },
    oldCustomer: {
      rate: 2.425,
      display: '2.425%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '20轉/10提',
      notes: '綁定華南永昌證券交割戶享 2.425%（活儲牌告 + 1.445%）；跨轉 20 次需前月平均餘額達 10 萬，未達 5轉/5提'
    },
    oldCustomerTaskNotMet: {
      rate: 1.925,
      display: '1.925%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '20轉/10提',
      notes: '未綁證券交割戶時利率（活儲牌告 + 0.945%）；跨轉 20 次需前月平均餘額達 10 萬，未達 5轉/5提'
    }
  },
  // The 300k cap is conditional: the base cap is 200k, raised to 300k the month
  // after logging in to online banking or the app AND holding either a card
  // autopay mandate or USD 1,000 in the account. The free-transfer count runs off
  // a separate condition (Minions debit card spend), so it is not toggled here.
  {
    id: '011',
    name: '上海 Cloud Bank',
    code: '011',
    newCustomer: {
      rate: 2.21,
      display: '2.210%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '10~15次',
      notes: '牌告 + 0.36%；開戶當月限額 20萬，解加碼條件次月起 30萬。跨轉提 15 次需小小兵 Debit 卡前月消費滿 5 千，否則 10 次'
    },
    newCustomerTaskNotMet: {
      rate: 2.21,
      display: '2.210%',
      quota: '20萬',
      numericQuota: 200000,
      transfers: '10次(共)',
      notes: '未達加碼條件時基本限額（牌告 + 0.36%）'
    },
    oldCustomer: {
      rate: 2.21,
      display: '2.210%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '10~15次',
      notes: '牌告 + 0.36%；已達加碼條件（登入網銀/APP ＋ 信用卡代扣繳或美金餘額 ≧ USD 1,000）'
    },
    oldCustomerTaskNotMet: {
      rate: 2.21,
      display: '2.210%',
      quota: '20萬',
      numericQuota: 200000,
      transfers: '10次(共)',
      notes: '未達加碼條件時基本限額（牌告 + 0.36%）'
    }
  },
  {
    id: '004',
    name: '台銀',
    code: '004',
    newCustomer: {
      rate: 2.2,
      display: '2.200%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/10提',
      notes: '網銀 99 轉'
    },
    oldCustomer: {
      rate: 2.2,
      display: '2.200%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/10提',
      notes: '牌告 + 0.36%'
    }
  },
  {
    id: '007',
    name: '一銀 iLEO',
    code: '007',
    newCustomer: {
      rate: 2.0,
      display: '2.000%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '10轉/10提',
      notes: ''
    },
    oldCustomer: {
      rate: 2.0,
      display: '2.000%',
      quota: '15萬',
      numericQuota: 150000,
      transfers: '10轉/10提',
      notes: ''
    }
  },
  {
    id: '005',
    name: '土銀',
    code: '005',
    newCustomer: {
      rate: 2.215,
      display: '2.215%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/5提',
      notes: '牌告 + 0.375%'
    },
    oldCustomer: {
      rate: 2.115,
      display: '2.115%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/5提',
      notes: '牌告 + 0.275%'
    }
  },
  {
    id: '823',
    name: '將來銀行',
    code: '823',
    newCustomer: {
      rate: 2.069,
      display: '2.069%',
      quota: '200萬',
      numericQuota: 2000000,
      transfers: '50轉/5提',
      notes: '解任務次月起 5~200萬享 2.1%、5萬內 0.875%（200萬攤算約 2.069%），逾 200 萬為 1.6%'
    },
    newCustomerTaskNotMet: {
      rate: 1.582,
      display: '1.582%',
      quota: '200萬',
      numericQuota: 2000000,
      transfers: '50轉/5提',
      notes: '未解任務時 5~200萬享 1.6%、5萬內 0.875%（200萬攤算約 1.582%）'
    },
    oldCustomer: {
      rate: 2.069,
      display: '2.069%',
      quota: '200萬',
      numericQuota: 2000000,
      transfers: '50轉/5提',
      notes: '解任務次月起 5~200萬享 2.1%、5萬內 0.875%（200萬攤算約 2.069%），逾 200 萬為 1.6%'
    },
    oldCustomerTaskNotMet: {
      rate: 1.582,
      display: '1.582%',
      quota: '200萬',
      numericQuota: 2000000,
      transfers: '50轉/5提',
      notes: '未解任務時 5~200萬享 1.6%、5萬內 0.875%（200萬攤算約 1.582%）'
    }
  },
  {
    id: '826',
    name: '樂天',
    code: '826',
    newCustomer: {
      rate: 10.0,
      display: '10.000%',
      quota: '1萬',
      numericQuota: 10000,
      transfers: '15~20次',
      notes: '開戶次日至次月底：1萬內 10%、1~5萬 2.8%、逾 5 萬 1.6%'
    },
    oldCustomer: {
      rate: 1.6,
      display: '1.600%',
      quota: '無上限',
      numericQuota: Infinity,
      transfers: '5~20次',
      notes: '要解任務（連結帳戶付款 5 次等），次月享 1.6%'
    }
  },
  {
    id: '824',
    name: '連線 LINE',
    code: '824',
    newCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '3000萬',
      numericQuota: 30000000,
      transfers: '30~50次',
      notes: '口袋帳戶'
    },
    oldCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '3000萬',
      numericQuota: 30000000,
      transfers: '0~50次',
      notes: '口袋帳戶'
    }
  },
  {
    id: '807',
    name: '永豐 DAWHO',
    code: '807',
    newCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '20次(共)',
      notes: '需解任務升級大戶（如當月平均財富達 30 萬）'
    },
    oldCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '30萬',
      numericQuota: 300000,
      transfers: '20次(共)',
      notes: '大戶等級專屬，需逐月解任務維持'
    }
  },
  {
    id: '805',
    name: '遠東 Bankee',
    code: '805',
    newCustomer: {
      rate: 3.435,
      display: '3.435%',
      quota: '5萬',
      numericQuota: 50000,
      transfers: '6轉/6提',
      notes: '必須以推薦碼開戶，享 3.435% 6 個月（基本 1.435% 無上限）'
    },
    oldCustomer: {
      rate: 1.435,
      display: '1.435%',
      quota: '無上限',
      numericQuota: Infinity,
      transfers: '6轉/6提',
      notes: '成功邀請一人可享 3.435% 6 個月（額度 5 萬）'
    }
  },
  {
    id: '006',
    name: '合庫',
    code: '006',
    newCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '12萬',
      numericQuota: 120000,
      transfers: '16轉/8提',
      notes: ''
    },
    oldCustomer: {
      rate: 1.5,
      display: '1.500%',
      quota: '12萬',
      numericQuota: 120000,
      transfers: '6轉/6提',
      notes: ''
    }
  },
  {
    id: '017',
    name: '兆豐 MegaLite',
    code: '017',
    newCustomer: {
      rate: 1.325,
      display: '1.325%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/10提',
      notes: '活儲機動 + 0.395%'
    },
    oldCustomer: {
      rate: 1.325,
      display: '1.325%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10轉/10提',
      notes: '活儲機動 + 0.395%'
    }
  },
  {
    id: '053',
    name: '台中 Lolly',
    code: '053',
    newCustomer: {
      rate: 1.88,
      display: '1.880%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10次(共)',
      notes: '限量 5,000 名'
    },
    oldCustomer: {
      rate: 1.0,
      display: '1.000%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '10次(共)',
      notes: ''
    }
  },
  {
    id: '009',
    name: '彰銀 e財寶',
    code: '009',
    newCustomer: {
      rate: 2.5,
      display: '2.500%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '30轉/30提',
      notes: '開戶次月 1 日起共計 3 個月（2027 辦法未公告，沿用 2026 條款）'
    },
    oldCustomer: {
      rate: 1.641,
      display: '1.641%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '30轉/30提',
      notes: '大柴任務 10萬內 4%（需台幣月均餘額 40 萬 + 任務 5 選 3，攤算約 1.641%）；小柴 2%（2027 辦法未公告，沿用 2026 條款）'
    },
    oldCustomerTaskNotMet: {
      rate: 0.905,
      display: '0.905%',
      quota: '10萬',
      numericQuota: 100000,
      transfers: '30轉/30提',
      notes: '未達分級任務時利率（基本優惠，牌告 + 0.05%）'
    }
  }
];
