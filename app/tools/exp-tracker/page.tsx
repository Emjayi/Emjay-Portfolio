"use client";
import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";

interface Expense {
	description: string;
	amount: number;
}

const ExpenseTracker = () => {
  const { t } = useToolLocale();
	const [expenses, setExpenses] = useState<Expense[]>([]);
	const [description, setDescription] = useState<string>("");
	const [amount, setAmount] = useState<string>("");

	const addExpense = () => {
		if (description && amount) {
			setExpenses([...expenses, { description, amount: parseFloat(amount) }]);
			setDescription("");
			setAmount("");
		}
	};

	const totalExpenses = expenses.reduce(
		(total, expense) => total + expense.amount,
		0,
	);

	return (
		<div>
			<input
				type="text" dir="auto" aria-label={t("Description", "شرح هزینه")}
				placeholder={t("Description", "شرح هزینه")}
				value={description}
				onChange={(e) => setDescription(e.target.value)}
			/>
			<input
				type="number" dir="ltr" aria-label={t("Amount", "مبلغ")}
				placeholder={t("Amount", "مبلغ")}
				value={amount}
				onChange={(e) => setAmount(e.target.value)}
			/>
			<button onClick={addExpense}>{t("Add Expense", "افزودن هزینه")}</button>
			<ul>
				{expenses.map((expense, index) => (
					<li key={index}>
						<bdi>{expense.description}</bdi>: <bdi dir="ltr">${expense.amount.toFixed(2)}</bdi>
					</li>
				))}
			</ul>
			<p>{t("Total Expenses:", "جمع هزینه‌ها:")} <bdi dir="ltr">${totalExpenses.toFixed(2)}</bdi></p>
		</div>
	);
};

export default ExpenseTracker;
