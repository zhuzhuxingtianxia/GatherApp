// Copyright (c) 2026 Huawei Device Co., Ltd. All rights reserved
// Use of this source code is governed by a MIT license that can be
// found in the LICENSE file.

#pragma once
#include <functional>
#include <UIScheduler.h>
#include <memory>
#include "RNOH/TaskExecutor/TaskExecutor.h"

namespace rnoh {
class WorkletsUIScheduler : public std::enable_shared_from_this<WorkletsUIScheduler>, public worklets::UIScheduler {
private:
    std::shared_ptr<TaskExecutor> m_taskExecutor;

public:
    WorkletsUIScheduler(std::shared_ptr<TaskExecutor> taskExecutor);
    void scheduleOnUI(std::function<void()> job) override;

protected:
    // worklets::UIScheduler pure virtual (0.12): answers whether the caller is
    // already on the UI thread, cached in TLS by the base class.
    bool queryIsOnUIThread() const override;
};
} // namespace rnoh