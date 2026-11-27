
(() => {
 const $ = id => document.getElementById(id);
 const board=$("board"), layer=$("tilesLayer"), character=$("character"), overlay=$("overlay");
 const audio=$("audio"), file=$("musicFile");
 const BUILT_IN_MUSIC={sunset:"../assets/c325d4afb251cf79.mp3",neon:"../assets/958fd7d7cb60232e.mp3",forest:"../assets/c059fadbd0a8358d.mp3",whatsapp1:"../assets/8f31e36855376ec8.mp3",whatsapp2:"../assets/edff67f51b59a46a.mp3",whatsapp3:"../assets/61c87b330821de81.mp3"};
const BEATMAPS={sunset:[[1.6500,0],[2.2500,2],[2.8500,1],[3.4500,2],[4.0500,0],[4.6500,2],[5.2500,3],[5.8500,2],[6.4500,1],[7.0500,2],[7.6500,3],[8.2500,1],[8.8500,0],[9.4500,1],[10.0500,2],[10.6500,0],[11.2500,0],[11.8500,2],[12.4500,1],[13.0500,2],[13.6500,3],[14.2500,2],[14.8500,1],[15.4500,0],[16.0500,1],[16.6500,2],[17.2500,3],[17.8500,2],[18.4500,0],[19.0500,1],[19.6500,2],[20.2500,0]],neon:[[1.6500,0],[2.1857,3],[2.7214,2],[3.2571,3],[3.7929,1],[4.3286,3],[4.8643,2],[5.4000,0],[5.9357,0],[6.4714,2],[7.0071,3],[7.5429,2],[8.0786,1],[8.6143,2],[9.1500,3],[9.6857,0],[10.2214,0],[10.7571,3],[11.2929,2],[11.8286,3],[12.3643,1],[12.9000,3],[13.4357,2],[13.9714,0],[14.5071,2],[15.0429,3],[15.5786,1],[16.1143,2],[16.6500,0],[17.1857,2],[17.7214,3],[18.2571,0]],forest:[[1.6500,0],[2.2883,1],[2.9266,3],[3.5649,2],[4.2032,0],[4.8415,2],[5.4798,1],[6.1181,3],[6.7564,1],[7.3947,0],[8.0330,2],[8.6713,3],[9.3096,0],[9.9479,1],[10.5862,2],[11.2245,1],[11.8628,0],[12.5011,1],[13.1394,3],[13.7777,2],[14.4160,2],[15.0543,1],[15.6926,0],[16.3309,3],[16.9691,1],[17.6074,0],[18.2457,2],[18.8840,3],[19.5223,0],[20.1606,2],[20.7989,1],[21.4372,0]]};
const UPLOADED_BEATMAPS={whatsapp1:[[1.974,3],[2.647,3],[3.715,3],[4.272,3],[5.178,3],[5.526,3],[6.060,0],[6.594,1],[7.036,1],[7.430,2],[7.872,2],[8.731,2],[9.543,2],[10.379,2],[10.820,1],[12.260,1],[12.655,0],[13.328,2],[13.746,0],[14.187,3],[14.791,0],[15.232,0],[15.627,0],[16.045,0],[16.718,2],[17.160,2],[17.554,1],[18.158,2],[18.553,0],[20.085,2],[20.503,0],[20.921,3],[21.339,3],[22.361,0],[22.732,0],[23.174,3],[23.591,0],[24.288,0],[24.706,3],[25.147,3],[25.565,2],[25.960,2],[26.378,2],[26.982,0],[27.469,1],[27.864,0],[28.677,0],[29.489,0],[29.954,2],[30.372,0],[30.999,1],[32.810,0],[33.251,2],[34.110,2],[34.505,0],[35.341,2],[36.014,3],[36.432,0],[36.827,3],[37.268,1],[37.663,2],[38.104,2],[38.708,0],[39.126,2],[39.474,0],[39.962,2],[40.356,0],[40.797,0],[41.192,0],[42.005,0],[42.655,2],[43.073,1],[43.723,0],[44.071,2],[45.581,2],[46.161,0],[46.602,2],[47.253,2],[47.671,2],[48.089,2],[48.715,0],[49.482,0],[50.155,3],[50.573,1],[50.968,3],[51.850,3],[52.407,2],[52.872,0],[53.940,0],[54.520,0],[55.426,0],[56.216,0],[57.934,3],[58.793,0],[59.606,0],[60.047,2],[60.651,0],[61.022,2],[62.113,1],[63.390,2],[63.762,0],[64.203,2],[64.598,0],[64.946,0],[65.480,0],[65.898,0],[66.293,0],[66.920,2],[67.408,2],[67.825,3],[68.452,0],[68.870,0],[69.312,0],[69.706,0],[70.356,1],[70.774,0],[71.169,1],[71.796,2],[72.214,0],[72.609,1],[73.050,0],[73.723,2],[74.165,2],[74.582,3],[75.651,0],[76.045,0],[76.440,0],[76.858,1],[77.299,0],[77.787,1],[78.158,0],[78.600,3],[79.041,0],[79.482,3],[79.900,0],[80.991,3],[81.827,3],[82.500,0],[83.127,2],[83.476,0],[85.008,0],[85.867,0],[86.680,0],[87.144,2],[87.516,0],[87.957,1],[88.375,0],[89.211,1],[90.860,0],[91.254,3],[91.649,0],[92.067,0],[92.555,0],[92.949,0],[93.391,0],[94.041,2],[94.459,0],[94.877,1],[95.295,0],[95.713,3],[96.549,2],[96.967,3],[97.408,1],[97.802,2],[98.244,1],[98.847,2],[99.242,0],[99.892,0],[100.310,3],[100.728,2],[101.146,1],[101.564,1],[101.959,0],[102.818,0],[103.236,0],[104.072,3],[104.490,1],[104.908,0],[105.326,3],[105.767,3],[106.185,3],[106.580,2],[106.998,2],[107.601,0],[108.066,0],[108.484,0],[109.296,0],[110.086,0],[110.573,3],[110.945,2],[111.340,2],[112.454,3],[113.058,1],[113.429,0],[113.894,2],[114.730,2],[115.101,0],[115.937,0],[116.750,0],[117.586,0],[119.095,3],[119.699,3],[120.070,0],[120.535,2],[120.930,0],[121.347,0],[121.998,3],[122.578,0],[123.368,0],[123.832,1],[124.250,0],[124.598,2],[125.899,0],[126.317,1],[126.665,0],[127.129,2],[127.779,2],[128.197,1],[128.615,2],[129.033,1],[129.962,0],[130.659,3],[131.077,1],[131.471,0],[132.331,3],[132.865,3],[133.283,0],[134.420,0],[135.001,0],[135.883,0],[136.649,0],[138.391,0],[139.250,0],[140.063,0],[140.504,2],[141.061,0],[141.711,0],[142.547,1],[143.592,2],[144.219,0],[145.705,3],[146.262,0],[147.516,0],[149.026,2],[149.629,0],[150.837,0],[152.323,1],[152.741,1],[153.112,0],[153.948,2],[154.343,0],[155.458,3],[155.852,0],[156.247,0],[156.897,2],[157.269,2],[157.687,2],[158.151,2],[158.569,2],[158.917,2],[159.382,1],[159.800,0],[160.218,2],[160.612,2],[160.984,0],[161.448,2],[162.029,3],[162.470,0],[162.842,0],[163.677,1],[164.072,0],[164.537,2],[164.931,0],[165.326,3],[165.744,0],[166.162,0],[166.835,2],[167.230,0]],whatsapp2:[[1.997,2],[3.135,3],[3.692,3],[4.203,3],[5.317,3],[5.851,3],[6.362,2],[7.430,3],[7.872,3],[8.313,2],[8.824,2],[9.288,3],[9.706,3],[10.612,2],[11.029,2],[11.447,3],[11.819,0],[12.399,2],[12.934,2],[13.491,3],[14.025,3],[14.582,3],[15.000,2],[15.395,2],[15.813,3],[16.208,3],[16.765,2],[17.299,0],[17.833,2],[18.390,1],[18.924,3],[19.365,0],[19.760,2],[20.178,0],[20.550,3],[21.130,2],[21.664,0],[22.198,2],[22.756,0],[23.290,3],[23.847,0],[24.358,2],[24.938,3],[25.472,2],[26.030,0],[26.564,2],[27.051,2],[27.400,2],[27.794,3],[28.212,0],[28.677,1],[29.304,0],[29.791,2],[30.140,2],[30.674,2],[31.068,2],[31.463,0],[31.974,2],[32.578,0],[33.042,1],[33.390,2],[33.948,2],[34.342,3],[35.016,2],[35.410,2],[35.828,1],[36.409,0],[36.827,0],[37.198,2],[37.616,0],[37.965,0],[38.313,2],[38.708,0],[39.102,0],[39.567,2],[39.938,2],[40.472,2],[41.030,0],[41.587,2],[41.982,0],[42.353,0],[42.934,2],[43.468,0],[44.002,2],[44.536,0],[45.070,2],[45.534,0],[45.952,2],[46.347,3],[47.044,2],[47.438,2],[47.833,0],[48.390,0],[48.855,1],[49.203,2],[49.621,2],[50.016,0],[50.550,2],[51.037,3],[51.386,2],[51.780,3],[52.198,0],[52.756,2],[53.313,0],[53.801,3],[54.242,2],[54.683,2],[55.078,3],[55.472,0],[56.030,1],[56.564,0],[57.075,2],[57.632,2],[58.212,1],[58.630,0],[59.025,2],[59.443,2],[60.116,2],[60.534,3],[60.883,3],[61.486,2],[61.951,2],[62.299,3],[62.717,2],[63.112,0],[63.623,3],[64.134,3],[64.482,3],[64.900,2],[65.550,3],[65.991,2],[66.664,3],[67.082,1],[67.477,0],[68.011,2],[68.569,3],[69.056,3],[69.590,1],[69.939,2],[70.356,2],[71.030,2],[71.448,2],[71.843,0],[72.307,2],[72.678,2],[73.189,2],[73.630,3],[73.979,0],[74.675,2],[75.117,1],[75.465,3],[76.092,0],[76.487,2],[76.881,0],[77.230,0],[77.578,2],[77.973,2],[78.391,0],[78.855,2],[79.226,2],[79.761,2],[80.295,0],[80.852,2],[81.270,2],[81.618,2],[82.222,2],[82.733,0],[83.220,2],[83.801,1],[84.358,2],[84.915,0],[85.473,2],[85.960,3],[86.309,2],[86.703,0],[87.098,0],[87.562,2],[88.120,2],[88.491,2],[88.909,1],[89.281,0],[89.792,2],[90.140,3],[90.651,2],[91.069,2],[91.463,0],[92.021,2],[92.578,1],[93.089,3],[93.646,0],[94.203,2],[94.737,0],[95.295,1],[95.852,0],[96.363,2],[96.897,2],[97.477,2],[97.895,0],[98.290,2],[98.708,2],[99.405,2],[99.823,3],[100.496,3],[100.891,2],[101.564,3],[101.982,2],[102.400,0],[102.934,3],[103.422,3],[103.770,3],[104.165,2],[104.559,2],[105.117,1],[105.581,2],[105.929,3],[106.347,1],[106.742,0],[107.299,2],[107.764,2],[108.344,3],[108.878,3],[109.227,2],[109.621,2],[110.318,2],[110.713,2],[111.084,0],[111.618,2],[112.129,2],[112.477,2],[112.895,3],[113.267,0],[113.871,2],[114.381,3],[115.008,2],[115.612,2],[116.030,2],[116.564,3],[116.982,2],[117.400,2],[117.818,1],[118.213,2],[118.747,0],[119.281,2],[119.699,2],[120.117,2],[120.535,0],[120.906,3],[121.347,2],[121.765,2],[122.508,2],[123.043,1],[123.391,2],[123.809,0],[124.204,0],[124.738,2],[125.202,3],[125.574,2],[125.968,3],[126.363,0],[126.897,2],[127.408,1],[127.756,2],[128.174,2],[128.546,0],[129.080,2],[129.544,3],[129.939,2],[130.334,3],[130.728,0],[131.309,2],[131.843,0],[132.354,3],[132.934,0],[133.468,3],[134.026,0],[134.467,2],[134.838,2],[135.372,2],[135.930,0],[136.464,3],[137.300,0],[137.834,3],[138.275,2],[138.646,2],[139.064,2],[139.436,3],[139.993,3],[141.642,2],[142.756,3],[143.337,3],[143.824,2],[144.567,2],[144.916,3],[145.473,3],[146.007,2],[146.727,2],[147.098,3],[147.493,3],[148.468,2],[149.211,3],[149.862,3],[150.535,2],[150.883,2],[151.464,0],[152.021,2],[152.578,0],[153.112,2],[153.577,2],[153.925,2],[154.343,3],[154.761,2],[155.295,2],[155.829,3],[156.386,2],[156.944,0],[157.478,2],[157.965,2],[158.314,2],[158.708,2],[159.126,2],[159.660,2],[160.148,3],[160.752,2],[161.286,0],[161.843,2],[162.377,2],[162.934,3],[163.352,0],[163.770,2],[164.165,0],[164.560,3],[165.117,2],[165.651,2],[166.208,0],[166.696,3],[167.044,2],[167.439,3],[167.834,0],[168.321,3],[168.925,0],[169.390,2],[169.761,2],[170.295,2],[170.713,0],[171.410,2],[171.804,2],[172.199,0],[172.756,1],[173.198,3],[173.569,2],[173.987,3],[174.660,2],[175.055,2],[175.473,1],[175.868,3],[176.309,0],[176.843,2],[177.261,2],[177.609,0],[178.097,2],[178.747,0],[179.304,2],[179.839,1],[180.349,2],[180.791,0],[181.232,2],[181.626,0],[182.021,0],[182.579,0],[183.113,0],[183.647,2],[184.204,0],[184.692,2],[185.179,0],[185.597,2],[185.992,0],[186.340,3],[186.944,0],[187.478,0],[188.012,2],[188.500,2],[189.103,2],[189.544,0],[189.939,2],[190.357,0],[191.031,2],[191.425,0],[191.843,0],[192.354,2],[192.888,3],[193.445,2],[194.026,0],[194.583,2],[195.117,0],[195.651,2],[196.209,0],[196.719,2],[197.254,0],[197.834,2],[198.275,0],[198.647,2],[199.088,2],[199.761,2],[200.179,3],[200.528,0],[201.108,2],[201.572,2],[201.921,3],[202.362,2],[202.757,0],[203.267,3],[203.778,3],[204.127,3],[204.545,2],[205.195,3],[205.613,2],[206.309,2],[206.704,1],[207.122,0],[207.656,3],[208.190,3],[208.701,3],[209.281,3],[209.792,2],[210.373,3],[210.884,1],[211.348,0],[211.743,3],[212.161,2],[212.834,2],[213.275,3],[213.949,2],[214.320,2],[214.785,1],[215.737,0],[216.364,2],[216.898,0],[217.362,2],[218.035,0],[218.500,2],[218.848,2],[219.382,2],[219.939,0],[220.497,2],[220.891,0],[221.286,0],[221.843,0],[222.378,0],[222.912,0],[223.446,0],[223.956,2],[224.444,0],[224.862,2],[225.257,3],[225.605,3],[226.209,2],[226.743,0],[227.300,0],[227.765,1],[228.136,2],[228.531,2],[228.926,0],[229.436,2],[229.785,3],[230.319,2],[230.713,0],[231.108,0],[231.619,2],[232.223,1],[232.710,3],[233.152,2],[233.593,3],[233.987,3],[234.382,0],[234.940,0],[235.474,0],[236.008,3],[236.542,2],[237.122,1],[237.540,0],[237.935,2],[238.353,2],[239.026,2],[239.444,3],[239.792,0],[240.396,2],[240.861,2],[241.488,2],[241.905,2],[242.300,2],[242.718,3],[243.392,3],[243.810,2],[244.460,3],[244.901,2],[245.574,3],[245.969,3],[246.387,0],[246.944,2],[247.478,3],[247.966,3],[248.314,2],[248.848,2],[249.266,2],[249.940,2],[250.358,2],[250.729,0],[251.217,2],[251.588,2],[252.122,2],[252.540,3],[252.889,0],[253.539,3],[254.026,3],[254.676,2],[255.234,2],[255.652,2],[256.186,3],[256.627,2],[257.045,2],[257.463,2],[257.834,2],[258.392,0],[258.926,2],[259.344,0],[260.017,2],[260.574,3],[261.108,2],[261.642,0],[262.200,2],[262.711,0],[263.221,2],[263.848,0],[264.382,2],[264.870,3],[265.218,2],[265.613,2],[266.008,0],[266.565,2],[267.029,2],[267.401,2],[267.796,2],[268.190,0],[268.725,2],[269.212,3],[269.584,2],[269.978,0],[270.373,0],[270.884,2],[271.418,3],[271.975,2],[272.556,0],[273.113,2],[273.554,2],[273.949,2],[274.344,3],[275.040,2],[275.435,2],[275.830,0],[276.317,2],[276.666,2],[277.200,2],[277.618,2],[278.013,3],[278.570,3],[279.011,2],[279.382,3]],whatsapp3:[[3.181,0],[4.226,2],[4.621,2],[4.992,2],[5.503,3],[6.014,0],[6.548,3],[7.059,3],[7.477,0],[7.848,3],[8.359,2],[8.754,3],[9.125,2],[9.660,1],[10.147,0],[10.635,3],[11.169,3],[11.703,3],[12.190,0],[12.701,3],[13.259,3],[14.025,3],[14.512,3],[15.070,2],[15.581,2],[15.975,2],[16.602,2],[16.997,1],[17.369,0],[17.903,0],[18.413,0],[18.924,3],[19.435,3],[19.969,1],[20.457,0],[21.014,1],[21.502,1],[21.920,0],[22.291,2],[22.802,2],[23.220,3],[23.591,3],[23.986,0],[24.381,2],[24.869,2],[25.287,2],[25.658,2],[26.169,0],[26.703,1],[27.191,1],[27.725,1],[28.259,1],[28.770,0],[29.280,1],[29.814,2],[30.302,1],[30.836,0],[31.324,2],[31.858,2],[32.392,0],[32.903,1],[33.297,1],[33.692,1],[34.157,0],[34.714,1],[35.225,1],[35.619,3],[36.014,2],[36.502,0],[37.036,1],[37.431,0],[37.825,2],[38.313,1],[38.847,1],[39.335,1],[39.892,1],[40.403,0],[40.937,3],[41.448,3],[41.842,1],[42.469,0],[42.980,3],[43.491,0],[44.025,2],[44.466,2],[45.070,1],[45.581,2],[45.976,1],[46.602,0],[47.137,3],[47.647,3],[48.158,1],[48.669,3],[49.203,1],[49.691,0],[50.109,3],[50.759,2],[51.130,2],[51.525,0],[52.036,1],[52.547,1],[52.965,0],[53.336,2],[53.847,2],[54.242,3],[54.613,3],[55.147,1],[55.635,0],[56.169,1],[56.657,1],[57.214,1],[57.702,0],[58.236,1],[58.654,3],[59.025,0],[59.420,2],[59.791,2],[60.302,2],[60.836,2],[61.347,2],[61.858,0],[62.346,3],[62.810,3],[63.414,1],[63.925,1],[64.598,1],[64.969,2],[65.480,1],[66.014,2],[66.502,2],[67.036,2],[67.431,0],[67.825,0],[68.336,2],[69.103,3],[69.613,1],[70.124,1],[70.589,1],[70.937,2],[71.425,1],[71.843,1],[72.214,0],[72.609,1],[72.980,2],[73.491,0],[74.025,1],[74.536,1],[75.070,1],[75.558,1],[76.092,3],[76.603,3],[77.137,3],[77.578,1],[78.158,1],[78.646,0],[79.064,3],[79.459,3],[79.993,1],[80.480,1],[80.991,1],[81.409,1],[81.781,1],[82.315,1],[82.802,3],[83.336,3],[83.847,1],[84.242,3],[84.614,3],[85.031,0],[85.426,2],[85.867,3],[86.309,1],[86.680,1],[87.214,1],[87.748,0],[88.143,2],[88.491,2],[89.002,2],[89.420,1],[89.815,1],[91.092,2],[91.487,2],[91.881,2],[92.369,3],[92.880,0],[93.414,3],[93.948,3],[94.343,0],[94.714,3],[95.225,2],[95.620,3],[95.991,1],[96.409,0],[96.781,2],[97.292,2],[97.826,2],[98.267,3],[98.847,3],[99.358,3],[99.776,3],[100.148,3],[100.542,3],[100.914,3],[101.425,2],[101.959,2],[102.470,2],[102.864,2],[103.213,0],[103.770,3],[104.281,2],[104.699,0],[105.070,2],[105.581,2],[105.976,3],[106.603,2],[106.998,2],[107.392,0],[107.903,3],[108.414,1],[108.832,0],[109.203,2],[109.691,2],[110.109,2],[110.481,3],[110.899,0],[111.270,2],[111.758,2],[112.176,0],[112.547,2],[113.081,0],[113.592,1],[114.103,1],[114.614,1],[115.032,0],[115.426,1],[115.914,1],[116.309,3],[116.703,2],[117.214,1],[117.725,0],[118.236,2],[118.770,2],[119.165,0],[119.792,1],[120.326,2],[120.837,1],[121.371,1],[121.882,0],[122.392,1],[122.903,2],[123.414,3],[123.948,2],[124.343,0],[124.714,2],[125.225,1],[125.759,1],[126.247,1],[126.665,1],[127.013,0],[127.826,3],[128.337,3],[128.731,1],[129.080,1],[129.892,1],[130.380,0],[130.798,3],[131.193,2],[131.680,1],[132.191,0],[132.865,1],[133.213,1],[134.026,3],[134.536,3],[135.070,1],[135.512,1],[136.092,1],[136.603,0],[136.998,3],[137.369,3],[138.043,2],[138.414,0],[138.948,3],[139.436,1],[139.993,1],[140.458,3],[141.015,3],[141.526,3],[142.036,0],[142.478,2],[143.081,2],[143.499,2],[143.848,0],[144.242,0],[144.614,1],[145.125,2],[145.659,3],[146.054,0],[146.448,2],[146.936,2],[147.470,2],[147.958,0],[148.515,0],[149.026,2],[149.792,3],[150.303,1],[150.814,3],[151.255,1],[151.882,2],[152.369,1],[152.903,2],[153.391,2],[153.925,2],[154.343,1],[154.738,2],[155.225,2],[155.899,3],[156.247,0],[156.665,1],[157.037,3],[157.547,1],[158.081,2],[158.476,0],[158.871,2],[159.382,1],[159.777,2],[160.125,1],[160.682,1],[161.193,1],[161.704,1],[162.168,1],[162.725,2],[163.236,3],[163.747,3],[164.281,1],[165.047,3],[165.558,0],[165.976,1],[166.348,2],[166.882,1],[167.393,1],[167.903,1],[168.368,1],[168.948,1],[169.459,3],[169.947,3],[170.481,1],[170.992,3],[171.526,0],[172.013,0],[172.547,3],[173.337,2],[173.825,2],[174.382,2],[174.869,0],[175.404,2],[175.891,2],[176.448,2],[176.866,2],[177.215,3],[177.726,0],[178.260,3],[178.770,1],[179.165,0],[179.537,2],[180.048,2],[180.582,2],[181.023,2],[181.626,2],[182.114,2],[182.532,1],[182.904,1],[183.438,2],[183.925,2],[184.436,1],[184.947,1],[185.388,2],[185.760,2],[186.247,2],[186.665,2],[187.014,2],[187.455,0],[187.826,2],[188.337,1],[188.848,0],[189.336,0],[189.753,2],[190.102,2],[190.659,1],[191.170,1],[191.588,0],[191.959,2],[192.470,2],[193.004,2],[193.469,2],[193.887,2],[194.281,0],[194.746,2],[195.280,2],[195.721,0],[196.093,2],[196.603,2],[197.114,2],[197.625,2],[198.438,2]]};
const UPLOADED_LANE_FREQS={whatsapp1:[269.978,345.874,611.073,865.764],whatsapp2:[286.506,432.052,530.616,797.049],whatsapp3:[286.010,424.074,591.019,867.606]};
 let usingCustomMusic=false;
 function chooseBuiltInMusic(){
  const select=$("songSelect");
  if(!select || usingCustomMusic)return;
  const key=select.value;
  activeBeatmap=BEATMAPS[key]||UPLOADED_BEATMAPS[key]||null;
  laneFreq=UPLOADED_LANE_FREQS[key]||DEFAULT_LANE_FREQ.slice();
  nextBeatIndex=0;lastMusicTime=0;
  audio.pause();audio.src=BUILT_IN_MUSIC[key];audio.loop=true;
  const labels={sunset:"Atardecer amazónico",neon:"Río de neón",forest:"Selva encantada",whatsapp1:"Solo Para Ti selva — Sonido 2000",whatsapp2:"Shipbo Enamorado — Internacional Privados",whatsapp3:"La Charapita — Internacional Yurimaguas"};
  $("songName").textContent=labels[key]||"Mi canción";
  $("songTime").textContent="00:00";
  audio.volume=muted?0:.55;
 }

 const SPRITES={idle:"../assets/baf0b34c42959955.webp",run:["../assets/4d15dd958ddc6981.webp","../assets/33dc546cb2f9a8cc.webp","../assets/2f0854a1ea98b431.webp","../assets/8396d26d47f88b79.webp","../assets/6aab427243566eb3.webp","../assets/1c506f9fd92620d7.webp"],jump:["../assets/387a50aeb0543e5e.webp","../assets/c4f2836df5c9d546.webp","../assets/53e4fdf848a92431.webp","../assets/224a39b8ffe1288b.webp"],celebrate:["../assets/39f6935f45bcecaa.webp","../assets/ff67a33534e1b328.webp","../assets/6e96fc17758e8838.webp"]};
let characterFrameTimer=null;
function showCharacterFrames(frames,interval=100,loop=true){
  clearInterval(characterFrameTimer);
  const img=character.querySelector("img");
  let frame=0;
  img.src=frames[0];
  if(frames.length<2)return;
  characterFrameTimer=setInterval(()=>{
    if(frame<frames.length-1){frame++;img.src=frames[frame];}
    else if(loop){frame=0;img.src=frames[frame];}
    else{clearInterval(characterFrameTimer);characterFrameTimer=null;}
  },interval);
}
function showMariettaIdle(){
  clearInterval(characterFrameTimer);characterFrameTimer=null;
  character.querySelector("img").src=SPRITES.idle;
}
function showMariettaRun(){
  showCharacterFrames(SPRITES.run,105,true);
}

 const scoreEl=$("score"), bestEl=$("best"), livesEl=$("lives"), comboEl=$("combo");
 let playing=false, paused=false, score=0, lives=3, combo=0, best=0, tiles=[];
 let aguajeLivesUsed=0, awaitingAguajeResume=false, rescueGraceUntil=0;
 let last=0, spawn=0, speed=.22, raf=0, muted=false, audioUrl=null, songDuration=0;
 let activeBeatmap=null, nextBeatIndex=0, lastMusicTime=0;
 const NOTE_TRAVEL_SECONDS=1.65, HIT_WINDOW_SECONDS=.22;
 try{best=Number(localStorage.getItem("pianoMariettaBest")||0)}catch(e){}
 bestEl.textContent=best;
 let laneFreq=[261.63,293.66,329.63,349.23];
 const DEFAULT_LANE_FREQ=[261.63,293.66,329.63,349.23];;
 const laneKeys=[["KeyD","Digit1"],["KeyF","Digit2"],["KeyJ","Digit3"],["KeyK","Digit4"]];
 let audioCtx=null;
 function playNote(lane){
  try{
   audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
   if(audioCtx.state==="suspended")audioCtx.resume();
   const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
   osc.type="sine";osc.frequency.value=laneFreq[lane];
   gain.gain.setValueAtTime(.001,audioCtx.currentTime);
   gain.gain.exponentialRampToValueAtTime(.14,audioCtx.currentTime+.015);
   gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.24);
   osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.25);
  }catch(e){}
 }
 function updateHud(){
  scoreEl.textContent=score.toLocaleString("es-PE");
  comboEl.textContent="×"+combo;
  livesEl.textContent="♥ ".repeat(lives).trim()||"—";
 }
 function laneX(lane, progress){
  const topLeft=.43, topWidth=.14, mobile=board.clientWidth<=650, bottomLeft=mobile?.01:.12, bottomWidth=mobile?.98:.76;
  const left=topLeft+(bottomLeft-topLeft)*progress;
  const width=topWidth+(bottomWidth-topWidth)*progress;
  return (left+width*(lane+.5)/4)*board.clientWidth;
 }
 function createTile(lane=null,targetTime=null,nowMusic=0){
  if(lane===null)lane=Math.floor(Math.random()*4);
  const el=document.createElement("button");
  el.className="tile";el.type="button";el.textContent="♫";
  el.setAttribute("aria-label","Nota musical, carril "+(lane+1));
  const t={el,lane,y:0,hit:false,targetTime,spawnAt:targetTime===null?null:targetTime-NOTE_TRAVEL_SECONDS};
  el.addEventListener("pointerdown",e=>{e.preventDefault();hit(t)});
  layer.appendChild(el);tiles.push(t);positionTile(t);
 }
 function positionTile(t){
  const h=board.clientHeight, startY=h*.20, endY=h*.78;
  let p;
  if(t.targetTime!==null && t.targetTime!==undefined){
   const nowMusic=audio.currentTime;
   p=Math.max(0,Math.min(1,(nowMusic-t.spawnAt)/Math.max(.001,t.targetTime-t.spawnAt)));
   t.y=p*(endY-startY);
  }else{
   p=Math.max(0,Math.min(1,t.y/Math.max(1,endY-startY)));
  }
  const x=laneX(t.lane,p);
  const y=startY+t.y;
  const scale=.35+p*.95;
  t.el.style.left=x+"px";t.el.style.top=y+"px";
  t.el.style.width=(5.5+p*5.2)+"%";
  t.el.style.height=(15+p*25)+"px";
  t.el.style.transform=`translate(-50%,-50%) scale(${scale})`;
 }
 function createSpark(lane){
  const x=laneX(lane,1);
  for(let i=0;i<7;i++){
   const s=document.createElement("span");s.className="spark";
   s.textContent=["✦","♫","♥","✧"][i%4];
   s.style.left=(x+(Math.random()-.5)*55)+"px";
   s.style.top=(board.clientHeight*.78+(Math.random()-.5)*25)+"px";
   layer.appendChild(s);setTimeout(()=>s.remove(),750);
  }
 }
 function toast(text){
  const el=$("toast");el.textContent=text;el.classList.remove("show");void el.offsetWidth;el.classList.add("show");
 }
 function jump(lane){
  character.style.left=((lane+.5)*100/4)+"%";
  const celebrateNow=combo>0 && combo%5===0;
  character.classList.remove("running","jump");void character.offsetWidth;
  showCharacterFrames(celebrateNow?SPRITES.celebrate:SPRITES.jump,105,false);
  character.classList.add("jump");
  setTimeout(()=>{
   character.classList.remove("jump");
   if(playing){showMariettaRun();character.classList.add("running");}
   else{showMariettaIdle();}
  },celebrateNow?720:430);
  const key=document.querySelector(`.key[data-lane="${lane}"]`);
  key.classList.add("active");setTimeout(()=>key.classList.remove("active"),160);
 }
 function hit(t){
  if(!playing||paused||t.hit)return;
  const target=board.clientHeight*.78;
  if(t.targetTime!==null && t.targetTime!==undefined){
   const timingError=audio.currentTime-t.targetTime;
   if(Math.abs(timingError)>HIT_WINDOW_SECONDS){toast(timingError<0?"¡Espera el compás!":"¡Llegaste tarde!");return}
  }else{
   const tileCenter=parseFloat(t.el.style.top)||0;
   if(Math.abs(tileCenter-target)>board.clientHeight*.20){toast("¡Espera la línea!");return}
  }
  t.hit=true;playNote(t.lane);combo++;score+=combo>0?1+Math.floor(combo/8):1;
  updateHud();jump(t.lane);createSpark(t.lane);
  toast(combo%8===0?"¡INCREÍBLE!":"¡PERFECTO!");
  removeTile(t);
  if(score>best){best=score;bestEl.textContent=best;try{localStorage.setItem("pianoMariettaBest",best)}catch(e){}}
  speed=Math.min(.42,.22+Math.floor(score/12)*.012);
 }
 function removeTile(t){t.el.remove();tiles=tiles.filter(x=>x!==t)}
 function updateAguaje(){
  $("aguajeCount").textContent=aguajeLivesUsed+"/2";
  const rescue=$("aguajeRescue");
  rescue.classList.toggle("available",lives<=0 && aguajeLivesUsed<2);
  rescue.disabled=!(lives<=0 && aguajeLivesUsed<2);
  if(aguajeLivesUsed>=2)rescue.textContent="AGUAJE YA REGALÓ SUS 2 VIDAS";
 }
 function touchAguaje(){
  if(lives>0){toast("¡Aguaje te ayudará cuando pierdas tus vidas!");return;}
  if(aguajeLivesUsed>=2){toast("Aguaje ya regaló sus 2 vidas");return;}
  aguajeLivesUsed++;lives=1;combo=0;updateHud();updateAguaje();
  // Entrega la vida y congela por completo la partida hasta que el jugador decida continuar.
  playing=true;paused=true;awaitingAguajeResume=true;
  cancelAnimationFrame(raf);audio.pause();
  // Retira las notas que estaban a punto de llegar para que la vida recién recibida no se pierda inmediatamente.
  tiles.forEach(t=>t.el.remove());tiles=[];
  spawn=0;
  character.classList.remove("jump","running");showMariettaIdle();
  $("panelTitle").textContent="¡AGUAJE TE REGALA UNA VIDA!";
  $("panelText").innerHTML="🐾 Aguaje te ha regalado <b>+1 vida</b>.<br>Respira, prepárate y pulsa CONTINUAR cuando estés listo.";
  $("startBtn").textContent="▶ CONTINUAR";
  $("loadFromPanel").classList.add("hidden");
  overlay.classList.remove("hidden");
  toast("♥ ¡AGUAJE TE REGALA +1 VIDA!");
 }
 function continueAfterAguaje(){
  if(!awaitingAguajeResume)return startGame();
  // El botón CONTINUAR es la única forma de reanudar después del regalo.
  if(!paused)return;
  awaitingAguajeResume=false;
  overlay.classList.add("hidden");
  playing=true;paused=false;last=performance.now();rescueGraceUntil=last+3500;
  showMariettaRun();character.classList.add("running");
  if(audio.src)audio.play().catch(()=>{});
  $("startBtn").textContent="▶ JUGAR";
  raf=requestAnimationFrame(loop);
 }
 function loseLife(){
  lives=Math.max(0,lives-1);combo=0;updateHud();updateAguaje();toast("¡SIGUE EL RITMO!");
  if(lives<=0)gameOver();
 }
 function startGame(){
  cancelAnimationFrame(raf);tiles.forEach(t=>t.el.remove());tiles=[];
  score=0;lives=3;combo=0;aguajeLivesUsed=0;awaitingAguajeResume=false;rescueGraceUntil=0;speed=.22;spawn=0;nextBeatIndex=0;lastMusicTime=0;paused=false;playing=true;last=performance.now();
  updateHud();updateAguaje();overlay.classList.add("hidden");$("pauseBtn").textContent="Ⅱ";showMariettaRun();character.classList.add("running");
  if(audio.src){audio.pause();audio.currentTime=0;audio.play().catch(()=>{})}
  raf=requestAnimationFrame(loop);
 }
 function gameOver(){
  playing=false;paused=false;cancelAnimationFrame(raf);audio.pause();character.classList.remove("running","jump");showMariettaIdle();
  $("panelTitle").textContent="¡Fin de la canción!";
  $("panelText").innerHTML=`Tu puntuación: <b>${score.toLocaleString("es-PE")}</b><br>Tu récord: <b>${best.toLocaleString("es-PE")}</b><br>¡Toca a Aguaje para recibir una vida extra!`;
  updateAguaje();
  $("startBtn").textContent="↻ JUGAR DE NUEVO";$("loadFromPanel").classList.remove("hidden");
  overlay.classList.remove("hidden");
 }
 function gameVictory(){
  if(!playing)return;
  playing=false;paused=false;cancelAnimationFrame(raf);audio.pause();
  tiles.forEach(t=>t.el.remove());tiles=[];
  character.classList.remove("running","jump");showCharacterFrames(SPRITES.celebrate,115,false);
  $("panelTitle").textContent="¡VICTORIA!";
  $("panelText").innerHTML=`¡Lo lograste!<br>Marietta celebra contigo. 🎉<br>Puntaje: <b>${score.toLocaleString("es-PE")}</b><br>Récord: <b>${best.toLocaleString("es-PE")}</b>`;
  $("startBtn").textContent="↻ JUGAR DE NUEVO";
  $("loadFromPanel").classList.remove("hidden");
  $("progressFill").style.width="100%";
  $("songTime").textContent="01:30 / 01:30";
  overlay.classList.remove("hidden");
 }
 function loop(now){
  if(!playing||paused)return;
  const dt=Math.min(40,now-last);last=now;
  const nowMusic=audio.currentTime;
  // Límite máximo por canción: 90 segundos. Al llegar, Marietta gana y celebra.
  if(audio.src && nowMusic>=90){gameVictory();return;}
  if(activeBeatmap && !audio.paused){
   if(nowMusic+0.25<lastMusicTime){
    nextBeatIndex=0;
    // Remove any stale tiles at the loop boundary so the next musical phrase starts cleanly.
    tiles.forEach(t=>t.el.remove());tiles=[];
   }
   while(nextBeatIndex<activeBeatmap.length &&
         activeBeatmap[nextBeatIndex][0]-NOTE_TRAVEL_SECONDS<=nowMusic){
    const event=activeBeatmap[nextBeatIndex++];
    if(event[0]>=nowMusic-HIT_WINDOW_SECONDS && performance.now()>=rescueGraceUntil)createTile(event[1],event[0],nowMusic);
   }
   for(const t of [...tiles]){
    positionTile(t);
    if(!t.hit && performance.now()>=rescueGraceUntil && nowMusic>t.targetTime+HIT_WINDOW_SECONDS){
     removeTile(t);loseLife();if(!playing)return;
    }
   }
  }else{
   spawn+=dt;
   const interval=Math.max(510,980-score*4);
   if(spawn>=interval){createTile();spawn=0}
   const move=speed*dt;
   for(const t of [...tiles]){
    t.y+=move;positionTile(t);
    const target=board.clientHeight*.78;
    if(!t.hit && performance.now()>=rescueGraceUntil && t.y+25>target+board.clientHeight*.055){removeTile(t);loseLife();if(!playing)return}
   }
  }
  lastMusicTime=nowMusic;
  if(audio.src&&!audio.paused&&songDuration){
   $("progressFill").style.width=(Math.min(audio.currentTime,90)/90*100)+"%";
   $("songTime").textContent=formatTime(Math.min(audio.currentTime,90))+" / 01:30";
  }
  raf=requestAnimationFrame(loop);
 }
 function formatTime(s){if(!Number.isFinite(s))return "00:00";return String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0")}
 function togglePause(){
  if(!playing)return;
  paused=!paused;
  $("pauseBtn").textContent=paused?"▶":"Ⅱ";
  if(paused){cancelAnimationFrame(raf);audio.pause();character.classList.remove("running");showMariettaIdle();toast("PAUSA")}
  else{last=performance.now();showMariettaRun();character.classList.add("running");if(audio.src)audio.play().catch(()=>{});raf=requestAnimationFrame(loop)}
 }
 function pressLane(lane){
  if(!playing||paused)return;
  const candidates=tiles.filter(t=>t.lane===lane&&!t.hit).sort((a,b)=>Math.abs(a.y-board.clientHeight*.58)-Math.abs(b.y-board.clientHeight*.58));
  if(candidates.length)hit(candidates[0]);else{playNote(lane);jump(lane)}
 }
 document.querySelectorAll(".key").forEach(k=>{
  const lane=Number(k.dataset.lane);
  k.addEventListener("pointerdown",e=>{e.preventDefault();pressLane(lane)});
 });
 document.addEventListener("keydown",e=>{
  if(e.repeat)return;
  if(e.code==="Space"){e.preventDefault();if(!playing)startGame();else togglePause();return}
  for(let i=0;i<4;i++)if(laneKeys[i].includes(e.code)){pressLane(i);break}
 });
 $("songSelect").addEventListener("change",()=>{audio.pause();usingCustomMusic=false;chooseBuiltInMusic();$("previewMusicBtn").textContent="▶ ESCUCHAR CANCIÓN"});
 $("previewMusicBtn").addEventListener("click",()=>{
  if(playing)return;
  if(!audio.paused){
   audio.pause();
   $("previewMusicBtn").textContent="▶ ESCUCHAR CANCIÓN";
   return;
  }
  usingCustomMusic=false;
  chooseBuiltInMusic();
  audio.currentTime=0;
  audio.play().then(()=>{
   $("previewMusicBtn").textContent="Ⅱ DETENER VISTA PREVIA";
  }).catch(()=>{
   $("previewMusicBtn").textContent="▶ ESCUCHAR CANCIÓN";
   toast("No se pudo reproducir el audio. Vuelve a intentarlo.");
  });
 });
 audio.addEventListener("pause",()=>{
  if(!playing)$("previewMusicBtn").textContent="▶ ESCUCHAR CANCIÓN";
 });
 audio.addEventListener("ended",()=>{
  if(playing){gameVictory();return;}
  $("previewMusicBtn").textContent="▶ ESCUCHAR CANCIÓN";
 });

 chooseBuiltInMusic();
 $("startBtn").addEventListener("click",continueAfterAguaje);
 $("aguajeTop").addEventListener("click",touchAguaje);
 $("aguajeRescue").addEventListener("click",touchAguaje);
 updateAguaje();
 $("pauseBtn").addEventListener("click",togglePause);
 $("musicBtn").addEventListener("click",()=>file.click());
 $("loadFromPanel").addEventListener("click",()=>file.click());
 file.addEventListener("change",()=>{
  const f=file.files&&file.files[0];if(!f)return;
  if(audioUrl)URL.revokeObjectURL(audioUrl);
  audioUrl=URL.createObjectURL(f);audio.pause();audio.src=audioUrl;audio.loop=false;
  activeBeatmap=null;laneFreq=DEFAULT_LANE_FREQ.slice();nextBeatIndex=0;lastMusicTime=0;usingCustomMusic=true;
  $("songName").textContent=f.name.replace(/\.[^.]+$/,"");
  $("songTime").textContent="00:00";
  audio.volume=muted?0:.55;
  audio.addEventListener("loadedmetadata",()=>{songDuration=audio.duration;$("songTime").textContent="00:00 / "+formatTime(songDuration)},{once:true});
 });
 $("volumeBtn").addEventListener("click",()=>{
  muted=!muted;audio.muted=muted;$("volumeBtn").textContent=muted?"×":"♫";
 });
 audio.addEventListener("ended",()=>{$("progressFill").style.width="100%"});
 window.addEventListener("resize",()=>tiles.forEach(positionTile));
 window.addEventListener("beforeunload",()=>{if(audioUrl)URL.revokeObjectURL(audioUrl)});
})();
