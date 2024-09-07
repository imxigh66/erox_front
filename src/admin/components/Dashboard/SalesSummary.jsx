import React, { useEffect, useState } from 'react';
import { TotalSales } from '../../../../Api/adminApi'; // Метод для получения общих продаж
import { GetAllOrders } from '../../../../Api/orderApi'; // Метод для получения всех заказов
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import './SalesSummary.css';

// Регистрация компонентов Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SalesSummary = () => {
    const [data, setData] = useState({
        todayCount: 0,
        thisWeekCount: 0,
        thisMonthCount: 0,
        totalCount: 0,
    });

    const [salesData, setSalesData] = useState([]);

    // Метод для получения общих данных продаж (TotalSales)
    const fetchTotalSales = async () => {
        try {
            const response = await TotalSales();
            setData(response.data);
        } catch (error) {
            console.error('Error fetching total sales:', error);
        }
    };

    // Метод для получения данных о продажах для диаграммы
    const fetchSalesForChart = async () => {
        try {
            const response = await GetAllOrders();
            const orders = response.data;

            // Текущая дата
            const today = new Date();
            let todayCount = 0;
            let thisWeekCount = 0;

            // Группируем заказы по месяцам
            const monthlySales = Array(12).fill(0); // Создаем массив с 12 элементами для каждого месяца

            orders.forEach(order => {
                // Проверим, есть ли поле createdDate и имеет ли оно корректный формат
                if (order.createdDate) {
                    const orderDate = new Date(order.createdDate); // Пробуем преобразовать дату

                    // Проверяем, является ли дата допустимой
                    if (!isNaN(orderDate.getTime())) {
                        const month = orderDate.getMonth(); // Получаем месяц (0 = Январь, 11 = Декабрь)
                        monthlySales[month] += 1; // Увеличиваем количество продаж для этого месяца

                        // Проверяем, если заказ за сегодня
                        if (orderDate.toDateString() === today.toDateString()) {
                            todayCount += 1;
                        }

                        // Проверяем, если заказ за текущую неделю
                        const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
                        if (orderDate >= startOfWeek) {
                            thisWeekCount += 1;
                        }
                    } else {
                        console.error('Invalid Date:', order.createdDate); // Логируем ошибку, если дата недействительна
                    }
                } else {
                    console.error('Missing createdDate in order:', order); // Логируем заказ, если поле отсутствует
                }
            });

            setData((prevData) => ({
                ...prevData,
                todayCount,
                thisWeekCount,
            }));

            const chartData = monthlySales.map((sales, index) => ({
                month: index + 1,
                sales: sales,
            }));

            console.log('Formatted Chart Data:', chartData); // Логируем отформатированные данные
            setSalesData(chartData);
        } catch (error) {
            console.error('Error fetching sales for chart:', error);
        }
    };

    useEffect(() => {
        fetchTotalSales(); // Вызов метода для получения общих данных продаж
        fetchSalesForChart(); // Вызов метода для получения данных для диаграммы
    }, []);

    // Названия месяцев для диаграммы
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Формируем данные для диаграммы
    const chartData = {
        labels: salesData.map((data) => monthNames[data.month - 1]), // Используем названия месяцев
        datasets: [
            {
                label: 'Sales',
                data: salesData.map((data) => data.sales),
                backgroundColor: 'rgba(75, 192, 192, 0.6)', // Цвет столбцов
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Sales Overview (Monthly)',
            },
        },
        scales: {
            y: {
                beginAtZero: true, // Начинаем ось Y с нуля
            },
        },
    };

    return (
        <div className="sales-summary">
            <div className="card-container">
                <div className="sales-card today-sales">
                    <h2>Today's Sales</h2>
                    <h1>{data.todayCount}</h1>
                </div>
                <div className="sales-card weekly-sales">
                    <h2>This Week's Sales</h2>
                    <h1>{data.thisWeekCount}</h1>
                </div>
                <div className="sales-card monthly-sales">
                    <h2>This Month's Sales</h2>
                    <h1>{data.thisMonthCount}</h1>
                </div>
                <div className="sales-card total-sales">
                    <h2>Total Sales</h2>
                    <h1>{data.totalCount}</h1>
                </div>
            </div>

            <div className="chart-container">
                {salesData.length > 0 ? (
                    <Bar data={chartData} options={options} />
                ) : (
                    <p>No sales data available</p>
                )}
            </div>
        </div>
    );
};

export default SalesSummary;
