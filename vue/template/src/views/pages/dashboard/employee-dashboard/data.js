const circleChart1 = {
    series: [70],
    Circle1: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 700;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#10B3A1'],
        labels: ['Progress']
    }
};

const circleChart2 = {
    series: [70],
    Circle2: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 30;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#ECCA00'],
        labels: ['Progress']
    }
};

const circleChart3 = {
    series: [70],
    Circle3: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return "05";
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#FF6C03'],
        labels: ['Progress']
    }
};

const circleChart4 = {
    series: [70],
    Circle4: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 700;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#DF1F8F'],
        labels: ['Progress']
    }
};

const circleChart5 = {
    series: [70],
    Circle5: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 700;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#28A745'],
        labels: ['Progress']
    }
};

const circleChart6 = {
    series: [70],
    Circle6: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 700;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#DA2100'],
        labels: ['Progress']
    }
};

const circleChart7 = {
    series: [70],
    Circle7: {
        chart: {
            height: 70,
            width: 80,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '40%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '14px',
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return 5.8;
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#10B3A1'],
        labels: ['Progress']
    }
};

const polarchart = {
    series: [70, 85, 70, 40],
    Polar: {
        chart: {
            width: 330,
            height: 400,
            type: 'polarArea'
        },
        labels: ['Business', 'Design', 'Testing', 'Development'],

        fill: {
            opacity: 1,
            colors: ['#28A745', '#327FE6', '#FF6C03', '#ECCA00'],
        },
        stroke: {
            width: 0,

        },
        yaxis: {
            show: false
        },
        legend: {
            show: false
        },
        plotOptions: {
            polarArea: {
                rings: {
                    strokeWidth: 0
                },
                spokes: {
                    strokeWidth: 0
                },
            }
        },
        theme: {
            monochrome: {
                enabled: true,
                shadeTo: 'light',
                shadeIntensity: 0.6
            }
        }
    }
};

const applicationsChart = {
    series: [88, 66, 33, 17],
    applications: {
        chart: {
            height: 320,
            type: 'donut',
            toolbar: {
                show: false,
            },
        },

        colors: ['#282BC3', '#28A745', '#FF6C03', '#DA2100'],

        labels: ['Total', 'Selected', 'Shortlisted', 'Rejected'],
        legend: {
            show: false // <-- Add this section
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 250,
                    height: 300,
                },
            }
        }]
    }
}

const chartFemale = {
    series: [40],
    Female: {
        chart: {
            height: 170,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '60%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '20px',
                        fontWeight: 600,
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return val + "%";
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#911891'],
        labels: ['Progress']
    }
};

const chartMale = {
    series: [60],
    Male: {
        chart: {
            height: 170,
            type: 'radialBar',
            toolbar: { show: false }
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '60%'
                },
                dataLabels: {
                    show: true,
                    name: {
                        show: false
                    },
                    value: {
                        show: true,
                        fontSize: '20px',
                        fontWeight: 600,
                        color: '#333',
                        offsetY: 5,
                        formatter: function (val) {
                            return val + "%";
                        }
                    }
                },
                track: {
                    background: '#f5f5f5',
                    strokeWidth: '100%'
                }
            }
        },
        colors: ['#FF6D00'], // Orange
        labels: ['Progress']
    }
};

const salaryChart = {
    series: [
        {
            name: "Received",
            data: [140, 150, 160, 150, 120, 180, 155, 200, 160],
        },
        {
            name: "Pending",
            data: [80, 90, 90, 90, 70, 130, 110, 140, 110],
        },
    ],
    salary: {
        chart: {
            type: "bar",
            toolbar: { show: false },
        },
        colors: ["#3E007C", "#FAB33D"],
        plotOptions: {
            bar: {
                columnWidth: "30%",
                borderRadius: 4,
            },
        },
        dataLabels: {
            enabled: false,
        },
        xaxis: {
            categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
        },
        legend: {
            position: "top",
        },
        grid: {
            padding: {
                top: 0,
                bottom: 0,
            },
        },
    },
}

const totalemployeeChart = {
    series: [88, 66, 33, 17],
    totalEmployee: {
        chart: {
            height: 320,
            type: 'donut',
            toolbar: {
                show: false,
            }
        },
        colors: ['#478CE9', '#E2359A', '#EECF1A', '#3EB058'],
        labels: ['Business', 'Development', 'Testing', 'Design'],
        legend: {
            position: 'bottom' // <-- Add this section
        },
        responsive: [{
            breakpoint: 480,
            options: {
                chart: {
                    width: 250,
                    height: 300,
                },
                legend: {
                    position: 'bottom',
                }
            }
        }]
    }
}
export {
    circleChart1, circleChart2, circleChart3, circleChart7, circleChart4, circleChart5,
    circleChart6, polarchart, applicationsChart, chartFemale, chartMale,salaryChart,totalemployeeChart
}