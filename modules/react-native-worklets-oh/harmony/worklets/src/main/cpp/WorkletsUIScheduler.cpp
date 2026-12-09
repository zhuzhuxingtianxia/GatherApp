// Copyright (c) 2026 Huawei Device Co., Ltd. All rights reserved
// Use of this source code is governed by a MIT license that can be
// found in the LICENSE file.

#include "WorkletsUIScheduler.h"

namespace rnoh {
WorkletsUIScheduler::WorkletsUIScheduler(std::shared_ptr<TaskExecutor> taskExecutor)
    : m_taskExecutor(taskExecutor) {}
void WorkletsUIScheduler::scheduleOnUI(std::function<void()> job) {
    if (m_taskExecutor->isOnTaskThread(TaskThread::MAIN)) {
        job();
        return;
    }
    UIScheduler::scheduleOnUI(job);
    if (!scheduledOnUI_.exchange(true)) {
        m_taskExecutor->runTask(TaskThread::MAIN, [weakSelf = weak_from_this()]() {
            if (auto self = weakSelf.lock()) {
                self->triggerUI();
            }
        });
    }
}
bool WorkletsUIScheduler::queryIsOnUIThread() const {
    return m_taskExecutor->isOnTaskThread(TaskThread::MAIN);
}
} // namespace rnoh
