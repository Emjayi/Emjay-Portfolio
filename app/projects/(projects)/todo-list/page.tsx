"use client";

import { useLocale } from "@/app/components/locale-provider"

import type React from "react";
import { useState, useEffect } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import Cookies from "js-cookie";

interface Task {
	id: string;
	text: string;
	completed: boolean;
}

const COOKIE_NAME = "neumorphic-tasks";

export default function NeumorphicTodo() {
  const locale = useLocale()
  const tr = (en: string, fa: string) => locale === "fa" ? fa : en

	const [tasks, setTasks] = useState<Task[]>([]);
	const [newTaskText, setNewTaskText] = useState("");
	const [isLoaded, setIsLoaded] = useState(false);

	// Load tasks from cookies on initial render
	useEffect(() => {
		const savedTasks = Cookies.get(COOKIE_NAME);
		if (savedTasks) {
			try {
				setTasks(JSON.parse(savedTasks));
			} catch (error) {
				console.error("Failed to parse tasks from cookie:", error);
			}
		} else {
			// Set default tasks if no cookie exists
			setTasks([]);
		}
		setIsLoaded(true);
	}, []);

	// Save tasks to cookies whenever they change
	useEffect(() => {
		if (isLoaded) {
			Cookies.set(COOKIE_NAME, JSON.stringify(tasks), { expires: 30 }); // Expires in 30 days
		}
	}, [tasks, isLoaded]);

	const addTask = () => {
		if (newTaskText.trim() === "") return;
		const newTask: Task = {
			id: Date.now().toString(),
			text: newTaskText,
			completed: false,
		};
		setTasks([...tasks, newTask]);
		setNewTaskText("");
	};

	const toggleTask = (id: string) => {
		setTasks(
			tasks.map((task) =>
				task.id === id ? { ...task, completed: !task.completed } : task,
			),
		);
	};

	const deleteTask = (id: string) => {
		setTasks(tasks.filter((task) => task.id !== id));
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			addTask();
		}
	};

	return (
		<div className="min-h-[20rem] flex items-center justify-center bg-[#191922] px-4 py-8">
			<div className="w-full max-w-md">
				<div
					className="p-8 rounded-3xl bg-[#191922]"
					style={{
						boxShadow: "10px 10px 20px #101019, -10px -10px 20px #272733",
					}}
				>
					<h2 className="text-2xl font-semibold text-gray-200 mb-6 text-center">
						{tr("Simple Todo List", "فهرست کارها")}
					</h2>

					{/* Input area */}
					<div
						className="flex items-center mb-8 p-4 rounded-2xl bg-[#191922]"
						style={{
							boxShadow:
								"inset 5px 5px 10px #101019, inset -5px -5px 10px #272733",
						}}
					>
						<input
							type="text"
							value={newTaskText}
                            disabled={!isLoaded}
                            dir="auto"
                            aria-label={tr("New task","کار جدید")}
							onChange={(e) => setNewTaskText(e.target.value)}
							onKeyDown={handleKeyDown}
							placeholder={tr("Add a new task...", "یک کار جدید بنویسید…")}
							className="flex-1 bg-transparent border-none outline-none text-gray-200 placeholder-gray-400"
						/>
						<button
							onClick={addTask}
                            disabled={!isLoaded || !newTaskText.trim()}
							className="ms-2 p-2 rounded-full bg-[#191922] text-gray-300 hover:text-white transition-colors duration-200 disabled:opacity-45 disabled:cursor-not-allowed"
							style={{
								boxShadow: "3px 3px 6px #101019, -3px -3px 6px #272733",
							}}
						>
							<Plus size={18} />
							<span className="sr-only">{tr("Add task", "افزودن کار")}</span>
						</button>
					</div>

					{/* Tasks list */}
					<div className="space-y-3">
						{tasks.map((task) => (
							<div
								key={task.id}
								className="flex items-center justify-between p-4 rounded-full bg-[#191922] transition-all duration-300"
								style={{
									boxShadow: "5px 5px 10px #101019, -5px -5px 10px #272733",
								}}
							>
								<div className="flex items-center">
									<button
										onClick={() => toggleTask(task.id)}
										className={`w-6 h-6 rounded-full me-3 flex items-center justify-center transition-all duration-300 ${
											task.completed
												? "bg-[#22222e] text-green-500"
												: "bg-[#191922]"
										}`}
										style={{
											boxShadow: task.completed
												? "inset 2px 2px 5px #101019, inset -2px -2px 5px #272733"
												: "3px 3px 6px #101019, -3px -3px 6px #272733",
										}}
										aria-label={
											task.completed ? tr("Mark as incomplete", "علامت‌گذاری به‌عنوان انجام‌نشده") : tr("Mark as complete", "علامت‌گذاری به‌عنوان انجام‌شده")
										}
									>
										{task.completed && <Check size={14} />}
									</button>
									<span
										className={`text-gray-200 transition-all duration-300 ${
											task.completed ? "line-through text-gray-400" : ""
										}`}
									>
										<bdi>{task.text}</bdi>
									</span>
								</div>
								<button
									onClick={() => deleteTask(task.id)}
									className="p-2 rounded-full text-gray-400 hover:text-red-500 transition-colors duration-200"
									aria-label={tr("Delete task", "حذف کار")}
								>
									<Trash2 size={16} />
								</button>
							</div>
						))}
					</div>

					{/* Task count */}
					<div className="mt-6 text-center text-sm text-gray-400">
						{tr(`${tasks.filter((task) => !task.completed).length} tasks remaining`, `${tasks.filter((task) => !task.completed).length} کار باقی مانده`)}
					</div>
				</div>
			</div>
		</div>
	);
}
