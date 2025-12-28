import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Users, DollarSign, CheckCircle, Facebook, Twitter, RectangleGoggles } from 'lucide-react';
import Main from '../layout/Main';

const MetricCard = ({ title, value, previous, progress, icon: Icon, trend }) => (
    <Card className="transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
            <Icon className="h-4 w-4 text-gray-400" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Previous: {previous}</span>
                <span className={`flex items-center font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {progress}
                    {trend === 'up' ? '↑' : '↓'}
                </span>
            </div>
        </CardContent>
    </Card>
);

const PlatformBudget = ({ platform, remaining, percentage, icon }) => {
    const getColor = () => {
        if (percentage >= 60) return 'bg-green-500';
        if (percentage >= 35) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    return (
        <div className="mb-4 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <span>{icon}</span>
                    <span className="text-sm font-medium">Remaining: {remaining}</span>
                </div>
                <span className="text-sm font-bold">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div 
                    className={`h-1.5 rounded-full transition-all duration-1000 ease-out ${getColor()}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

const MarketingDashboard = () => {
    const [timeframe, setTimeframe] = React.useState('7days');

    return (
        <Main>
            <div className="flex-1 overflow-y-auto">
                <div className="w-full p-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <h1 className="text-xl font-medium text-gray-900">Marketing</h1>
                        <div className="flex gap-2">
                            {['7 Days', '14 Days', '1 Month'].map((label, idx) => (
                                <button
                                    key={label}
                                    onClick={() => setTimeframe(label.toLowerCase().replace(' ', ''))}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        timeframe === label.toLowerCase().replace(' ', '')
                                            ? 'bg-green-500 text-white shadow-md'
                                            : 'bg-white text-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className='flex flex-col lg:flex-row gap-6'>
                        <div className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <MetricCard
                                title="Total Spend"
                                value="$8,765"
                                previous="$10,234"
                                progress="+14.32%"
                                icon={DollarSign}
                                trend="up"
                            />
                            <MetricCard
                                title="Visitor"
                                value="14,321"
                                previous="12,543"
                                progress="+14.23%"
                                icon={Users}
                                trend="up"
                            />
                            <MetricCard
                                title="Acquisition"
                                value="1,023"
                                previous="876"
                                progress="+16.73%"
                                icon={CheckCircle}
                                trend="up"
                            />
                            <MetricCard
                                title="Revenue"
                                value="$18,765"
                                previous="$15,432"
                                progress="+21.67%"
                                icon={TrendingUp}
                                trend="up"
                            />
                        </div>

                        <div className='lg:w-1/2 w-full mb-6'>
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle className="text-base">Traffic Source</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-64 flex items-end justify-between gap-4">
                                        {[
                                            { date: 'March 1', organic: 100, paid: 60 },
                                            { date: 'March 2', organic: 90, paid: 40 },
                                            { date: 'March 3', organic: 80, paid: 50 },
                                            { date: 'March 4', organic: 120, paid: 80 },
                                            { date: 'March 5', organic: 100, paid: 70 },
                                            { date: 'March 6', organic: 90, paid: 60 },
                                            { date: 'March 7', organic: 95, paid: 65 }
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex-1 flex flex-col items-center">
                                                <div className="w-full h-56 flex flex-col justify-end gap-1">
                                                    <div 
                                                        className="w-full bg-green-300 rounded-t transition-all duration-1000 ease-out hover:bg-green-400"
                                                        style={{ height: `${(item.organic / 200) * 100}%` }}
                                                    />
                                                    <div 
                                                        className="w-full bg-green-600 rounded-t transition-all duration-1000 ease-out hover:bg-green-700"
                                                        style={{ height: `${(item.paid / 200) * 100}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-gray-600 mt-2">{item.date.split(' ')[1]}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        {/* Acquisition vs Cost Chart */}
                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <CardTitle className="text-base">Acquisition vs Cost</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-64 flex items-end justify-between gap-2">
                                    {[
                                        { date: 'March 1', acq: 150, cost: 200 },
                                        { date: 'March 2', acq: 250, cost: 180 },
                                        { date: 'March 3', acq: 280, cost: 220 },
                                        { date: 'March 4', acq: 420, cost: 480 },
                                        { date: 'March 5', acq: 450, cost: 320 },
                                        { date: 'March 6', acq: 380, cost: 520 },
                                        { date: 'March 7', acq: 320, cost: 450 }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                                            <div className="w-full flex flex-col items-center justify-end h-56">
                                                <div 
                                                    className="w-full bg-blue-400 rounded-t transition-all duration-1000 ease-out hover:bg-blue-500"
                                                    style={{ height: `${(item.cost / 600) * 100}%` }}
                                                />
                                            </div>
                                            <div className="w-full flex flex-col items-center justify-end h-56 -mt-56">
                                                <div 
                                                    className="w-full bg-green-400 rounded-t transition-all duration-1000 ease-out hover:bg-green-500"
                                                    style={{ height: `${(item.acq / 600) * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-gray-600 mt-2">{item.date.split(' ')[1]}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Budget by Platform */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Budget by Platform</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <PlatformBudget platform="Facebook" remaining="$12,345" percentage={60} icon={<Facebook className='size-4' />} />
                                <PlatformBudget platform="X" remaining="$1,543" percentage={86} icon={<Twitter className='size-4' />} />
                                <PlatformBudget platform="Google" remaining="$5,678" percentage={67} icon={<RectangleGoggles className='size-4' />} />
                                <PlatformBudget platform="TikTok" remaining="$3,456" percentage={21} icon="🎵" />
                                <PlatformBudget platform="Bing" remaining="$2,098" percentage={35} icon="🅱️" />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </Main>
    );
};

export default MarketingDashboard;