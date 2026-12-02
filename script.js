
/* =====================================
   1. Supabase 연결 설정
===================================== */

// Supabase 프로젝트 URL
const SUPABASE_URL = "https://tdczrdhayrbepypdmcdo.supabase.co";

// Supabase Publishable Key
const SUPABASE_KEY = "sb_publishable_64ai58T_MxHTxd7_5icRJA_h75M4Cmf";

// Supabase 연결 객체 생성
const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


/* =====================================
   2. HTML 요소 가져오기
===================================== */

// 로그인 관련 요소
const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");

const authTitle = document.getElementById("auth-title");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");

const authButton = document.getElementById("auth-button");
const authSwitchButton = document.getElementById("auth-switch-button");
const authSwitchText = document.getElementById("auth-switch-text");
const authMessage = document.getElementById("auth-message");

const logoutButton = document.getElementById("logout-button");
const userEmail = document.getElementById("user-email");

// 가계부 요소
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const contentInput = document.getElementById("content");
const amountInput = document.getElementById("amount");
const addButton = document.getElementById("add-button");

const transactionList = document.getElementById("transaction-list");
const transactionCount = document.getElementById("transaction-count");
const deleteAllButton = document.getElementById("delete-all-button");

const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const totalBalance = document.getElementById("total-balance");
const balanceWarning = document.getElementById("balance-warning");


/* =====================================
   3. 회원가입 / 로그인 상태
===================================== */

let isSignUpMode = false;

// 현재 로그인 사용자
let currentUser = null;

// 화면에 표시할 거래 내역
let transactions = [];

// 마지막으로 처리한 로그인 사용자 ID
// 중복으로 거래 내역을 불러오는 현상 방지
let lastHandledUserId = undefined;


/* =====================================
   4. 카테고리 설정
===================================== */

const categoryData = {
    "수입": [
        { name: "월급", emoji: "💼" },
        { name: "용돈", emoji: "💰" },
        { name: "기타", emoji: "📌" }
    ],

    "지출": [
        { name: "식비", emoji: "🍚" },
        { name: "교통", emoji: "🚌" },
        { name: "쇼핑", emoji: "🛍️" },
        { name: "생활", emoji: "🏠" },
        { name: "기타", emoji: "📌" }
    ]
};


/* =====================================
   5. 로그인 / 회원가입 화면 전환
===================================== */

authSwitchButton.addEventListener("click", function() {

    isSignUpMode = !isSignUpMode;

    authMessage.textContent = "";
    authPassword.value = "";

    if (isSignUpMode) {

        authTitle.textContent = "회원가입";
        authButton.textContent = "회원가입";
        authSwitchText.textContent = "이미 회원이신가요?";
        authSwitchButton.textContent = "로그인";

    } else {

        authTitle.textContent = "로그인";
        authButton.textContent = "로그인";
        authSwitchText.textContent = "아직 회원이 아니신가요?";
        authSwitchButton.textContent = "회원가입";

    }

});


/* =====================================
   6. 회원가입 / 로그인 실행
===================================== */

authButton.addEventListener("click", async function() {

    const email = authEmail.value.trim();
    const password = authPassword.value;

    if (!email || !password) {

        authMessage.textContent = "이메일과 비밀번호를 입력해주세요.";
        return;

    }

    authButton.disabled = true;
    authButton.textContent = "처리 중...";

    authMessage.textContent = "";

    try {

        if (isSignUpMode) {

            // 회원가입
            const { data, error } = await db.auth.signUp({
                email: email,
                password: password
            });

            if (error) {
                throw error;
            }

            if (!data.session) {

                authMessage.style.color = "#2563eb";
                authMessage.textContent =
                    "회원가입이 완료되었습니다. 이메일 인증을 완료한 후 로그인해주세요.";

            } else {

                authMessage.style.color = "#2563eb";
                authMessage.textContent = "회원가입이 완료되었습니다.";

            }

        } else {

            // 로그인
            const { error } = await db.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) {
                throw error;
            }

        }

    } catch (error) {

        authMessage.style.color = "#dc2626";
        authMessage.textContent = error.message;

        alert("로그인 또는 회원가입 오류:\n" + error.message);

    } finally {

        authButton.disabled = false;
        authButton.textContent = isSignUpMode ? "회원가입" : "로그인";

    }

});


/* =====================================
   7. 로그아웃
===================================== */

logoutButton.addEventListener("click", async function() {

    const isConfirmed = confirm("로그아웃하시겠습니까?");

    if (!isConfirmed) {
        return;
    }

    try {

        const { error } = await db.auth.signOut();

        if (error) {
            throw error;
        }

    } catch (error) {

        alert("로그아웃에 실패했습니다:\n" + error.message);

        console.error("로그아웃 오류:", error);

    }

});


/* =====================================
   8. 로그인 / 로그아웃 화면 전환
===================================== */

// 로그인 전 화면
function showLoginScreen() {

    authSection.style.display = "block";
    appSection.style.display = "none";

    currentUser = null;

    // 화면에 남아 있는 거래 내역 비우기
    transactions = [];

    renderTransactions();

    authMessage.textContent = "";

    userEmail.textContent = "";

}


// 로그인 후 화면
async function showAppScreen(user) {

    currentUser = user;

    authSection.style.display = "none";
    appSection.style.display = "block";

    userEmail.textContent = user.email || "";

    setTodayDate();
    updateCategories();

    // 로그인하면 Supabase에서 내 거래 내역 불러오기
    try {

        await loadTransactions();

    } catch (error) {

        alert("거래 내역을 불러오지 못했습니다:\n" + error.message);

        console.error("거래 내역 조회 오류:", error);

    }

}


/* =====================================
   9. Supabase 거래 내역 조회
===================================== */

async function loadTransactions() {

    // 로그인하지 않은 경우 목록 비우기
    if (!currentUser) {

        transactions = [];
        renderTransactions();

        return;

    }

    // Supabase에서 현재 로그인한 사용자의 내역만 조회
    const { data, error } = await db
        .from("transactions")
        .select("id, user_id, date, type, category, description, amount")
        .eq("user_id", currentUser.id)
        .order("date", { ascending: false })
        .order("id", { ascending: false });

    // 조회 오류가 발생하면 호출한 곳으로 전달
    if (error) {
        throw error;
    }

    // Supabase 데이터를 기존 화면에서 사용하는 형식으로 변환
    transactions = (data || []).map(function(item) {

        return {
            id: item.id,
            date: item.date,
            type: item.type,
            category: item.category,

            // Supabase description을 기존 content에 연결
            content: item.description || "",

            amount: Number(item.amount)

        };

    });

    // 화면 업데이트
    renderTransactions();

}


/* =====================================
   10. 로그인 상태 변경 감지
===================================== */

// 로그인 상태가 변경되면 화면 전환
db.auth.onAuthStateChange(function(event, session) {

    // Supabase 인증 콜백 안에서 바로 추가 요청을 실행하지 않도록
    // 콜백이 끝난 다음 로그인 화면을 처리
    setTimeout(function() {

        handleAuthSession(session);

    }, 0);

});


// 로그인 상태 처리
async function handleAuthSession(session) {

    const user = session && session.user
        ? session.user
        : null;

    const userId = user ? user.id : null;

    // 같은 사용자의 인증 이벤트가 중복으로 발생하면
    // 거래 내역을 다시 불러오지 않음
    if (userId === lastHandledUserId) {
        return;
    }

    lastHandledUserId = userId;

    if (user) {

        await showAppScreen(user);

    } else {

        showLoginScreen();

    }

}


/* =====================================
   11. 날짜 설정
===================================== */

function setTodayDate() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;

}


/* =====================================
   12. 카테고리 변경
===================================== */

function updateCategories() {

    const selectedType = typeInput.value;
    const categories = categoryData[selectedType];

    categoryInput.innerHTML = "";

    categories.forEach(function(category) {

        const option = document.createElement("option");

        option.value = category.name;
        option.textContent = `${category.emoji} ${category.name}`;

        categoryInput.appendChild(option);

    });

}

typeInput.addEventListener("change", updateCategories);


/* =====================================
   13. 금액 표시 형식
===================================== */

function formatMoney(amount) {

    return Number(amount).toLocaleString("ko-KR") + "원";

}


/* =====================================
   14. 수입 / 지출 / 잔액 계산
===================================== */

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "수입") {

            income += transaction.amount;

        } else if (transaction.type === "지출") {

            expense += transaction.amount;

        }

    });

    const balance = income - expense;

    totalIncome.textContent = formatMoney(income);
    totalExpense.textContent = formatMoney(expense);
    totalBalance.textContent = formatMoney(balance);

    // 잔액이 마이너스이면 경고 표시
    balanceWarning.style.display = balance < 0 ? "block" : "none";

}


/* =====================================
   15. 내역 건수 계산
===================================== */

function updateTransactionCount() {

    const totalCount = transactions.length;

    const incomeCount = transactions.filter(function(transaction) {

        return transaction.type === "수입";

    }).length;

    const expenseCount = transactions.filter(function(transaction) {

        return transaction.type === "지출";

    }).length;

    transactionCount.textContent =
        `내역 총 ${totalCount}건 - 수입 ${incomeCount}건, 지출 ${expenseCount}건`;

}


/* =====================================
   16. 내역 목록 화면 업데이트
===================================== */

function renderTransactions() {

    transactionList.innerHTML = "";

    const sortedTransactions = [...transactions].sort(function(a, b) {

        return b.date.localeCompare(a.date);

    });

    // 내역이 없는 경우
    if (sortedTransactions.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.className = "empty-message";
        cell.textContent = "아직 내역이 없어요";

        row.appendChild(cell);
        transactionList.appendChild(row);

    } else {

        // 내역이 있는 경우
        sortedTransactions.forEach(function(transaction) {

            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            dateCell.textContent = transaction.date;

            const typeCell = document.createElement("td");
            typeCell.textContent = transaction.type;

            const categoryCell = document.createElement("td");

            const category = categoryData[transaction.type].find(function(item) {

                return item.name === transaction.category;

            });

            categoryCell.textContent = category
                ? `${category.emoji} ${category.name}`
                : transaction.category;

            const contentCell = document.createElement("td");
            contentCell.textContent = transaction.content;

            const amountCell = document.createElement("td");

            if (transaction.type === "수입") {

                amountCell.textContent = `+${formatMoney(transaction.amount)}`;
                amountCell.className = "income";

            } else {

                amountCell.textContent = `-${formatMoney(transaction.amount)}`;
                amountCell.className = "expense";

            }

            const deleteCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "삭제";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function() {

                deleteTransaction(transaction.id);

            });

            deleteCell.appendChild(deleteButton);

            row.appendChild(dateCell);
            row.appendChild(typeCell);
            row.appendChild(categoryCell);
            row.appendChild(contentCell);
            row.appendChild(amountCell);
            row.appendChild(deleteCell);

            transactionList.appendChild(row);

        });

    }

    // 목록을 다시 그릴 때마다 요약과 건수 갱신
    updateSummary();
    updateTransactionCount();

}


/* =====================================
   17. 개별 내역 삭제
   ※ 이번 단계에서는 기존 방식 유지
   ※ Supabase에서는 삭제하지 않음
===================================== */

function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });

    renderTransactions();

}


/* =====================================
   18. 내역 추가 - Supabase 저장
===================================== */

addButton.addEventListener("click", async function() {

    const date = dateInput.value;
    const type = typeInput.value;
    const category = categoryInput.value;
    const content = contentInput.value.trim();
    const amount = Number(amountInput.value);

    // 필수 항목 확인
    if (
        !date ||
        !type ||
        !category ||
        !content ||
        !amountInput.value ||
        !Number.isSafeInteger(amount) ||
        amount <= 0
    ) {

        alert("모든 항목을 올바르게 입력해주세요.");
        return;

    }

    // 로그인 여부 확인
    if (!currentUser) {

        alert("로그인이 필요합니다.");
        return;

    }

    // 중복 저장 방지
    addButton.disabled = true;

    const originalButtonText = addButton.textContent;
    addButton.textContent = "저장 중...";

    let isSaved = false;

    try {

        // Supabase transactions 테이블에 저장
        const { error } = await db
            .from("transactions")
            .insert({

                user_id: currentUser.id,
                date: date,
                type: type,
                category: category,

                // 기존 content 입력값을 description 컬럼에 저장
                description: content,

                amount: amount

            });

        if (error) {
            throw error;
        }

        // 여기까지 실행되면 Supabase 저장 성공
        isSaved = true;

        // 저장된 내용이므로 입력칸 초기화
        contentInput.value = "";
        amountInput.value = "";

        // 내용 입력칸에 커서 이동
        contentInput.focus();

        // 저장 성공 후 Supabase에서 목록 다시 조회
        await loadTransactions();

        alert("내역이 정상적으로 저장되었습니다.");

    } catch (error) {

        if (isSaved) {

            // 저장은 성공했지만 목록 조회가 실패한 경우
            alert(
                "내역은 Supabase에 저장되었지만 목록을 불러오지 못했습니다:\n"
                + error.message
            );

        } else {

            // Supabase 저장 자체가 실패한 경우
            alert("내역 저장 오류:\n" + error.message);

        }

        console.error("Supabase 거래 내역 처리 오류:", error);

    } finally {

        addButton.disabled = false;
        addButton.textContent = originalButtonText;

    }

});


/* =====================================
   19. 전체 내역 삭제
   ※ 이번 단계에서는 기존 방식 유지
   ※ Supabase에서는 삭제하지 않음
===================================== */

deleteAllButton.addEventListener("click", function() {

    if (transactions.length === 0) {

        alert("삭제할 내역이 없습니다.");
        return;

    }

    const isConfirmed = confirm("모든 내역을 삭제하시겠습니까?");

    if (isConfirmed) {

        transactions = [];

        renderTransactions();

        alert("모든 내역이 삭제되었습니다.");

    }

});


/* =====================================
   20. 초기 로그인 상태 확인
===================================== */

async function checkLoginSession() {

    try {

        const { data, error } = await db.auth.getSession();

        if (error) {
            throw error;
        }

        // 현재 로그인 상태 처리
        await handleAuthSession(data.session);

    } catch (error) {

        alert("로그인 상태 확인 오류:\n" + error.message);

        console.error("로그인 상태 확인 오류:", error);

        showLoginScreen();

    }

}


// 로그인 상태 확인 실행
checkLoginSession();
