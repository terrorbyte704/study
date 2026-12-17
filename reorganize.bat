@echo off
REM Study Hub - one-time folder cleanup. Double-click this file once; it deletes itself when done.
cd /d "%~dp0"

echo Removing old files...
if exist "ParallelMid.html" del /q "ParallelMid.html"
if exist "reusable_interactive_study_hub_prompt.md" del /q "reusable_interactive_study_hub_prompt.md"

echo Creating source folders...
mkdir "sources\data-mining" 2>nul
mkdir "sources\ai" 2>nul
mkdir "sources\mobile" 2>nul
mkdir "sources\parallel" 2>nul
mkdir "sources\_exam-info" 2>nul

set F=Final Stuff

REM ---- Data Mining (CIS 517) ----
move "%F%\Chap01-Introduction.pptx" "sources\data-mining\" >nul
move "%F%\Chap02-Data.pptx" "sources\data-mining\" >nul
move "%F%\Chap03-Data Warehousing and OLAP.pdf" "sources\data-mining\" >nul
move "%F%\[Updated] Chap04-PatternMiningBasic.pdf" "sources\data-mining\" >nul
move "%F%\Chap06-Classification-1.pdf" "sources\data-mining\" >nul
move "%F%\Chap08-Cluster Analysis-1.pdf" "sources\data-mining\" >nul
move "%F%\Chap11-Outlier detection.pdf" "sources\data-mining\" >nul
move "%F%\CIS 517 Data Mining - Final Instructions and Blueprint 27.docx" "sources\_exam-info\" >nul

REM ---- AI (ARTI-401) ----
move "%F%\Week 1 Intro to AI-2.pdf" "sources\ai\" >nul
move "%F%\Topic 2 Intelligent agents-Updated-2.pdf" "sources\ai\" >nul
move "%F%\Topic 3 Problem solving Agents-P1_Ch3-3.pdf" "sources\ai\" >nul
move "%F%\Topic-4 Problem solving Agents-P2_Ch4-3.pdf" "sources\ai\" >nul
move "%F%\Topic 5-Informed Search Algorithms-3.pdf" "sources\ai\" >nul
move "%F%\Topic-7 Logical Agents-2.pdf" "sources\ai\" >nul
move "%F%\Knowledge Representation-2.pdf" "sources\ai\" >nul
move "%F%\Week 9_Expert System.pdf" "sources\ai\" >nul
move "%F%\NLP.pdf" "sources\ai\" >nul
move "%F%\NLP Part-1-1.pdf" "sources\ai\" >nul
move "%F%\NLP Part (2).pdf" "sources\ai\" >nul
move "%F%\Lecture 11 Fuzzy Logic.pdf" "sources\ai\" >nul
move "%F%\Lecture 12 Intro to DS and ML .pdf" "sources\ai\" >nul
move "%F%\ARTI-401(Final Exam-2026).pdf" "sources\_exam-info\" >nul

REM ---- Mobile (CS 526) ----
move "%F%\Lecture 1 (Mobile Application Trends, Android OS)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 2 (Building User Interface)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 3(Android Architecture Stack, Introduction to UI)-2.pdf" "sources\mobile\" >nul
move "%F%\Creating Applications and Activities-1.pdf" "sources\mobile\" >nul
move "%F%\Lecture 5 (Intents)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 6 (Activity Lifecycle)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 7_ Fragments_Part1-3.pdf" "sources\mobile\" >nul
move "%F%\Lecture 7-part 2 (Fragments)-3.pdf" "sources\mobile\" >nul
move "%F%\Lecture 8 (Database-SQLite)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 9 (Content Providers)-2.pdf" "sources\mobile\" >nul
move "%F%\Lecture 10-11 (Broadcast Receivers)-1.pdf" "sources\mobile\" >nul
move "%F%\Lecture 13 Exploring Maps and Location Based Services)-1.pdf" "sources\mobile\" >nul
move "%F%\Lecture 14-15 (Threads in Android).pptx" "sources\mobile\" >nul
move "%F%\Lecture 15 iOS Development.pdf" "sources\mobile\" >nul

REM ---- Parallel Computing (ARTI 503) ----
move "%F%\0*.pdf" "sources\parallel\" >nul
move "%F%\1*.pdf" "sources\parallel\" >nul
move "%F%\Screenshot*Announcements.png" "sources\_exam-info\" >nul

REM ---- Shared ----
move "%F%\Final checklist.pdf" "sources\_exam-info\" >nul

REM Remove "Final Stuff" only if it is now empty (rd without /s refuses a non-empty folder)
rd "%F%" 2>nul
if exist "%F%" (
  echo.
  echo NOTE: some files were left in "Final Stuff" - check them and move them by hand.
) else (
  echo "Final Stuff" emptied and removed.
)

echo.
echo Done. The sources folder is listed in .gitignore, so your slides stay on this PC and are not published.
pause
(goto) 2>nul & del "%~f0"