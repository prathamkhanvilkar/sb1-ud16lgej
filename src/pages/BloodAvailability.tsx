import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';

interface BloodStock {
  type: string;
  available: number;
  reserved: number;
  expired: number;
  status: 'critical' | 'low' | 'adequate' | 'good';
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
}

const BloodAvailability = () => {
  const [bloodStocks, setBloodStocks] = useState<BloodStock[]>([]);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  // Simulate real-time data
  useEffect(() => {
    const generateBloodData = (): BloodStock[] => {
      const types = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
      return types.map(type => {
        const available = Math.floor(Math.random() * 100) + 10;
        let status: BloodStock['status'];
        if (available < 20) status = 'critical';
        else if (available < 40) status = 'low';
        else if (available < 70) status = 'adequate';
        else status = 'good';

        return {
          type,
          available,
          reserved: Math.floor(Math.random() * 15) + 2,
          expired: Math.floor(Math.random() * 5),
          status,
          lastUpdated: new Date().toLocaleTimeString(),
          trend: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)] as 'up' | 'down' | 'stable'
        };
      });
    };

    const updateData = () => {
      setBloodStocks(generateBloodData());
      setLastUpdate(new Date().toLocaleString());
    };

    updateData();
    const interval = setInterval(updateData, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'low': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'adequate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'good': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      case 'low': return <AlertTriangle className="h-4 w-4" />;
      case 'adequate': return <Activity className="h-4 w-4" />;
      case 'good': return <CheckCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <div className="w-4 h-4" />;
    }
  };

  const totalAvailable = bloodStocks.reduce((sum, stock) => sum + stock.available, 0);
  const criticalTypes = bloodStocks.filter(stock => stock.status === 'critical').length;
  const lowTypes = bloodStocks.filter(stock => stock.status === 'low').length;

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Blood Availability Dashboard</h1>
          <p className="text-xl text-gray-600 mb-2">
            Real-time blood inventory across all collection centers
          </p>
          <p className="text-sm text-gray-500">
            Last updated: {lastUpdate} • Updates every 30 seconds
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Units</p>
                <p className="text-3xl font-bold text-gray-800">{totalAvailable}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Blood Types</p>
                <p className="text-3xl font-bold text-gray-800">8</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Critical</p>
                <p className="text-3xl font-bold text-red-600">{criticalTypes}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock</p>
                <p className="text-3xl font-bold text-orange-600">{lowTypes}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        {(criticalTypes > 0 || lowTypes > 0) && (
          <div className="mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-xl font-bold text-red-800">Urgent Donation Needed</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {bloodStocks
                  .filter(stock => stock.status === 'critical' || stock.status === 'low')
                  .map(stock => (
                    <div key={stock.type} className="bg-white p-4 rounded-md">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-800">{stock.type}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(stock.status)}`}>
                          {stock.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Only {stock.available} units available
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Blood Availability Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Current Blood Stock</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Blood Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available Units
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reserved
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trend
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Updated
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bloodStocks.map((stock) => (
                  <tr key={stock.type} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="bg-red-800 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mr-3">
                          {stock.type}
                        </div>
                        <span className="font-medium text-gray-900">{stock.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-lg font-bold text-gray-800">{stock.available}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-600">{stock.reserved}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(stock.status)}`}>
                        {getStatusIcon(stock.status)}
                        <span className="ml-2 capitalize">{stock.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getTrendIcon(stock.trend)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {stock.lastUpdated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Blood Type Compatibility Chart */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Blood Type Compatibility</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-700 mb-4">Universal Donors & Recipients</h3>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-md">
                  <h4 className="font-bold text-red-800 mb-2">O- (Universal Donor)</h4>
                  <p className="text-sm text-gray-700">Can donate to all blood types</p>
                  <p className="text-lg font-bold text-red-800">
                    Available: {bloodStocks.find(s => s.type === 'O-')?.available || 0} units
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-md">
                  <h4 className="font-bold text-blue-800 mb-2">AB+ (Universal Recipient)</h4>
                  <p className="text-sm text-gray-700">Can receive from all blood types</p>
                  <p className="text-lg font-bold text-blue-800">
                    Available: {bloodStocks.find(s => s.type === 'AB+')?.available || 0} units
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-700 mb-4">Donation Guidelines</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p>• Donors must be 18-65 years old and weigh at least 110 lbs</p>
                <p>• Wait 56 days between whole blood donations</p>
                <p>• Eat iron-rich foods and stay hydrated before donating</p>
                <p>• Bring valid ID and list of current medications</p>
                <p>• Avoid alcohol 24 hours before donation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodAvailability;