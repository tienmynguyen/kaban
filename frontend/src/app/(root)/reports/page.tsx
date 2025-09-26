'use client';
import { FC, useRef } from 'react';
import { utils, writeFile } from 'xlsx';
import { useReactToPrint } from 'react-to-print';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/dashboard/header';
const ProjectReports: FC = () => {
  const reportRef = useRef<HTMLDivElement>(null);

  const exportToExcel = () => {
    const data = [
      ['Task', 'Assignee', 'Status', 'Due Date', 'Completion'],
      ['Homepage Redesign', 'Sarah', 'Completed', 'Jun 10', '100%'],
      ['API Integration', 'John', 'In Progress', 'Jun 15', '75%'],
      ['Mobile Responsive', 'Emma', 'Overdue', 'Jun 5', '40%'],
    ];

    const ws = utils.aoa_to_sheet(data);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'ProjectReport');
    writeFile(wb, 'ProjectReport.xlsx');
  };

  const exportToPDF = async () => {
    if (!reportRef.current) return;

    const canvas = await html2canvas(reportRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('ProjectReport.pdf');
  };

  const handlePrint = useReactToPrint({
    content: () => reportRef.current as HTMLElement,
    documentTitle: 'Project Report',
    pageStyle: `
    @page { size: auto; margin: 10mm; }
    @media print {
      body { -webkit-print-color-adjust: exact; }
    }
  `,
  } as any);

  return (
    <div ref={reportRef} className=" top-0 bg-white rounded-xl shadow-md overflow-hidden">
      <Sidebar />
      <Header />
      <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Dashboard Reports</h3>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <select className="block appearance-none bg-gray-100 border border-gray-300 text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-indigo-500">
              <option>Weekly Report</option>
              <option>Monthly Report</option>
              <option>Project Summary</option>
              <option>Team Performance</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <i className="fas fa-chevron-down"></i>
            </div>
          </div>
          <button
            onClick={exportToPDF}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center"
          >
            <i className="fas fa-file-pdf mr-2"></i>
            <span>Export PDF</span>
          </button>
          <button
            onClick={exportToExcel}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center"
          >
            <i className="fas fa-file-excel mr-2"></i>
            <span>Export Excel</span>
          </button>
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
          >
            <i className="fas fa-print mr-2"></i>
            <span>Print</span>
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {/* Summary Cards */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-blue-600 font-medium">Projects Completed</p>
                <p className="text-2xl font-bold text-blue-800 mt-1">10</p>
                <p className="text-xs text-blue-500 mt-1">+12% from last week</p>
              </div>
              <div className="bg-blue-100 p-2 rounded-lg">
                <i className="fas fa-tasks text-blue-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-blue-600 font-medium">Tasks Completed</p>
                <p className="text-2xl font-bold text-blue-800 mt-1">124</p>
                <p className="text-xs text-blue-500 mt-1">+12% from last week</p>
              </div>
              <div className="bg-blue-100 p-2 rounded-lg">
                <i className="fas fa-tasks text-blue-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-green-600 font-medium">On Time Rate</p>
                <p className="text-2xl font-bold text-green-800 mt-1">89%</p>
                <p className="text-xs text-green-500 mt-1">+5% from last month</p>
              </div>
              <div className="bg-green-100 p-2 rounded-lg">
                <i className="fas fa-check-circle text-green-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-purple-600 font-medium">Avg. Completion</p>
                <p className="text-2xl font-bold text-purple-800 mt-1">3.2 days</p>
                <p className="text-xs text-purple-500 mt-1">-0.5 days from last month</p>
              </div>
              <div className="bg-purple-100 p-2 rounded-lg">
                <i className="fas fa-clock text-purple-600"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tasks Completion Chart */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-medium text-gray-800">Tasks Completion Trend</h4>
              <select className="text-sm border border-gray-300 rounded px-2 py-1">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>This quarter</option>
              </select>
            </div>
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-400">Chart: Tasks completion over time</p>
            </div>
          </div>

          {/* Team Performance Chart */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-medium text-gray-800">Team Performance</h4>
              <select className="text-sm border border-gray-300 rounded px-2 py-1">
                <option>By Tasks</option>
                <option>By Hours</option>
                <option>By Quality</option>
              </select>
            </div>
            <div className="h-64 bg-gray-50 rounded flex items-center justify-center">
              <p className="text-gray-400">Chart: Team performance comparison</p>
            </div>
          </div>
        </div>

        {/* Detailed Report Table */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-gray-800">Detailed Task Report</h4>
            <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
              <i className="fas fa-filter mr-1"></i>
              <span>Filter</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Task
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Assignee
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Due Date
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Completion
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Homepage Redesign
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sarah</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jun 10</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: '100%' }}
                      ></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    API Integration
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">John</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      In Progress
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jun 15</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-500 h-2 rounded-full"
                        style={{ width: '75%' }}
                      ></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Mobile Responsive
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Emma</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      Overdue
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Jun 5</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectReports;
