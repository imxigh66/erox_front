import React, { useEffect, useState } from 'react';
import { RevenueByPeriod } from '../../../../Api/adminApi'; // Импортируем API функцию
import { CurrencyExchange, AttachMoney, Receipt, Cancel } from '@mui/icons-material'; // Импортируем иконки
import './RevenueStats.css'; // Подключаем стили

const RevenueStats = () => {
    const [monthlyRevenueData, setMonthlyRevenueData] = useState([]); // Данные для графика по месяцам
    const [dailyRevenue, setDailyRevenue] = useState(0);
    const [weeklyRevenue, setWeeklyRevenue] = useState(0);
    const [monthlyRevenue, setMonthlyRevenue] = useState(0);
    const [allTimeRevenue, setAllTimeRevenue] = useState(0);

    useEffect(() => {
        // Функция для запроса данных выручки по разным периодам
        const fetchRevenueData = async (periodType, setRevenue, setChartData) => {
            try {
                const response = await RevenueByPeriod(periodType);
                
                if (response.data && response.data.revenue) {
                    setRevenue(response.data.revenue); // Устанавливаем выручку для периода
                }

                if (setChartData && response.data.details) {
                    const formattedData = response.data.details.map((entry) => ({
                        month: entry.month,
                        revenue: entry.revenue
                    }));
                    setChartData(formattedData); // Форматируем и сохраняем данные для графика
                }
            } catch (error) {
                console.error(`Error fetching revenue for period ${periodType}:`, error);
            }
        };

        // Запрашиваем данные для каждого периода
        fetchRevenueData(0, setDailyRevenue);  // За день
        fetchRevenueData(1, setWeeklyRevenue); // За неделю
        fetchRevenueData(2, setMonthlyRevenue); // За месяц
        fetchRevenueData(3, setAllTimeRevenue, setMonthlyRevenueData); // За всё время с деталями по месяцам
    }, []);

    return (
        <div className="stats-at-glance">
            <h2>Stats at a glance</h2>

            {/* Карточки с суммами выручки */}
            <div className="stats-summary">
                <div className="stat-item">
                    <CurrencyExchange className="stat-icon" />
                    <h3>Daily Revenue</h3>
                    <p className="revenue-amount">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MDL' }).format(dailyRevenue)}</p>

                </div>
                <div className="stat-item">
                    <AttachMoney className="stat-icon" />
                    <h3>Weekly Revenue</h3>
                    <p className="revenue-amount">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MDL' }).format(weeklyRevenue)}</p>
                </div>
                <div className="stat-item">
                    <Receipt className="stat-icon" />
                    <h3>Monthly Revenue</h3>
                    <p className="revenue-amount">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MDL' }).format(monthlyRevenue)}</p>
                </div>
                <div className="stat-item">
                    <Cancel className="stat-icon" />
                    <h3>All Time Revenue</h3>
                    <p className="revenue-amount">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'MDL' }).format(allTimeRevenue)}</p>
                </div>
            </div>
        </div>
    );
};

export default RevenueStats;
