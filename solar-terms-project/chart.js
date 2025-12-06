// 初始化图表
const chartDom = document.getElementById('chart-container');
const myChart = echarts.init(chartDom);

// 准备图表数据
const terms = solarTermsData.map(item => item.name);
const temperatures = solarTermsData.map(item => item.temperature);

// 季节颜色定义 - 每个季节6个节气，从浅到深渐变
const seasonColors = [
    // 春季 (立春到谷雨) - 绿色系渐变
    '#E8F5E8', '#C8E6C9', '#A5D6A7', '#81C784', '#66BB6A', '#4CAF50',
    // 夏季 (立夏到大暑) - 红色系渐变  
    '#FFEBEE', '#FFCDD2', '#EF9A9A', '#E57373', '#EF5350', '#F44336',
    // 秋季 (立秋到霜降) - 黄色/橙色系渐变
    '#FFF3E0', '#FFE0B2', '#FFCC80', '#FFB74D', '#FFA726', '#FF9800',
    // 冬季 (立冬到大寒) - 蓝色系渐变
    '#E3F2FD', '#BBDEFB', '#90CAF9', '#64B5F6', '#42A5F5', '#2196F3'
];

// 季节名称数组，用于图例
const seasonNames = ['春季', '夏季', '秋季', '冬季'];

const option = {
    title: {
        text: '二十四节气气温变化',
        subtext: '数据来源：中国气象局 | 颜色按季节渐变',
        left: 'center',
        textStyle: {
            fontSize: 20,
            fontWeight: 'bold'
        }
    },
    tooltip: {
        trigger: 'item',
        formatter: function(params) {
            const data = solarTermsData[params.dataIndex];
            // 确定季节
            let season = '';
            if (params.dataIndex < 6) season = '春季';
            else if (params.dataIndex < 12) season = '夏季';
            else if (params.dataIndex < 18) season = '秋季';
            else season = '冬季';
            
            return `
                <div style="text-align: left;">
                    <strong>${data.name}</strong> (${season})<br/>
                    <span style="color: #666;">日期：${data.date}</span><br/>
                    <span style="color: #e74c3c;">平均气温：${data.temperature}°C</span><br/>
                    <span style="color: #3498db;">降水量：${data.precipitation}mm</span><br/>
                    <span style="color: #27ae60;">农事：${data.farming}</span><br/>
                    <span style="color: #9b59b6;">习俗：${data.custom}</span>
                </div>
            `;
        }
    },
    angleAxis: {
        type: 'category',
        data: terms,
        startAngle: 75,
        axisLabel: {
            color: '#666',
            fontSize: 12,
            fontWeight: 'bold'
        },
        axisLine: {
            lineStyle: {
                color: '#ddd'
            }
        }
    },
    radiusAxis: {
        min: -10,
        max: 40,
        axisLabel: {
            formatter: '{value}°C',
            color: '#666'
        },
        axisLine: {
            show: true,
            lineStyle: {
                color: '#ddd'
            }
        },
        splitLine: {
            lineStyle: {
                color: '#eee'
            }
        }
    },
    polar: {
        radius: [30, '80%'],
        center: ['50%', '55%']
    },
    series: [{
        type: 'bar',
        data: temperatures.map((temp, index) => {
            return {
                value: temp,
                itemStyle: {
                    color: seasonColors[index],
                    borderColor: '#fff',
                    borderWidth: 1
                },
                name: solarTermsData[index].name
            };
        }),
        coordinateSystem: 'polar',
        label: {
            show: true,
            position: 'middle',
            formatter: '{b}',
            color: '#333',
            fontSize: 11,
            fontWeight: 'bold'
        },
        emphasis: {
            focus: 'series',
            itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.3)',
                borderWidth: 2,
                borderColor: '#fff'
            }
        }
    }],
    legend: {
        show: true,
        data: seasonNames.map((name, index) => {
            return {
                name: name,
                // 使用每个季节的中间色作为图例颜色
                itemStyle: {
                    color: seasonColors[index * 6 + 2] // 取每个季节的第3个颜色
                }
            };
        }),
        bottom: 20,
        itemWidth: 20,
        itemHeight: 12,
        textStyle: {
            fontSize: 12,
            fontWeight: 'bold'
        }
    },
    // 添加背景色和边框
    backgroundColor: '#fafafa'
};

// 设置图表选项
myChart.setOption(option);

// 添加点击事件
myChart.on('click', function(params) {
    const data = solarTermsData[params.dataIndex];
    let season = '';
    if (params.dataIndex < 6) season = '春季';
    else if (params.dataIndex < 12) season = '夏季';
    else if (params.dataIndex < 18) season = '秋季';
    else season = '冬季';
    
    document.getElementById('term-name').innerHTML = `${data.name} <span style="color: #666; font-size: 14px;">(${season})</span>`;
    document.getElementById('term-date').textContent = `日期：${data.date}`;
    document.getElementById('term-temperature').textContent = `平均气温：${data.temperature}°C`;
    document.getElementById('term-activity').textContent = `农事活动：${data.farming}`;
    document.getElementById('term-custom').textContent = `传统习俗：${data.custom}`;
});

// 响应窗口大小变化
window.addEventListener('resize', function() {
    myChart.resize();
});