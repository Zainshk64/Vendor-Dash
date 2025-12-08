"use client";

import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import {useEffect, useState} from "react";

export function RevenueChart() {
	const [data, setData] = useState<any[]>([]);

	useEffect(() => {
		fetchRevenueData();
	}, []);

	const fetchRevenueData = async () => {
		try {
			const response = await fetch("/api/admin/analytics/revenue");
			const result = await response.json();
			setData(result.data || []);
		} catch (error) {
			console.error("Failed to fetch revenue data:", error);
		}
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle>Revenue Overview (Last 30 Days)</CardTitle>
			</CardHeader>
			<CardContent>
				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={data}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" />
						<YAxis />
						<Tooltip />
						<Bar dataKey="revenue" fill="hsl(var(--primary))" />
					</BarChart>
				</ResponsiveContainer>
			</CardContent>
		</Card>
	);
}
